// Image captioning in the browser: the ONNX export of ai-portfolio/ml-from-scratch's captioner (frozen ResNet-50 +
// Transformer decoder), run with onnxruntime-web. Same preprocessing and the same beam search as the Python code;
// scripts/demos/export_captioning.py checks the exported networks against PyTorch (qa/captioning_check.json).
import type * as Ort from 'onnxruntime-web'
import { Bpe, type BpeData } from './bpe'

const BASE = '/demos/captioning'
const MEAN = [0.485, 0.456, 0.406]
const STD = [0.229, 0.224, 0.225]

export interface Caption {
  text: string
  words: { piece: string; attention: number[] }[] // one 7×7 map (49 values) per generated token
}

type Progress = (loaded: number, total: number) => void

async function download(url: string, onChunk: (n: number) => void): Promise<Uint8Array> {
  const res = await fetch(url)
  if (!res.ok || !res.body) throw new Error(`${url}: ${res.status}`)
  const reader = res.body.getReader()
  const chunks: Uint8Array[] = []
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    onChunk(value.length)
  }
  const out = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0))
  let off = 0
  for (const c of chunks) {
    out.set(c, off)
    off += c.length
  }
  return out
}

export class Captioner {
  private constructor(
    private ort: typeof Ort,
    private encoder: Ort.InferenceSession,
    private decoder: Ort.InferenceSession,
    private bpe: Bpe,
    private bos: number,
    private eos: number,
  ) {}

  static async load(onProgress: Progress): Promise<Captioner> {
    const ort = await import('onnxruntime-web/wasm')
    ort.env.wasm.numThreads = 1 // GitHub Pages cannot send the headers that multi-threading needs
    const sizes = { encoder: 49_200_000, decoder: 29_300_000 } // approximate, for the progress bar only
    const total = sizes.encoder + sizes.decoder
    let loaded = 0
    const tick = (n: number) => onProgress((loaded += n), total)
    const [tok, enc, dec] = await Promise.all([
      fetch(`${BASE}/tokenizer.json`).then((r) => r.json() as Promise<BpeData & { special: Record<string, number> }>),
      download(`${BASE}/encoder.onnx`, tick),
      download(`${BASE}/decoder.onnx`, tick),
    ])
    const opts: Ort.InferenceSession.SessionOptions = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' }
    const encoder = await ort.InferenceSession.create(enc, opts)
    const decoder = await ort.InferenceSession.create(dec, opts)
    return new Captioner(ort, encoder, decoder, new Bpe(tok), tok.special['<bos>'] ?? 0, tok.special['<eos>'] ?? 0)
  }

  /** Resize to 224×224 (the whole photo, stretched, as in training) and normalise with the ImageNet statistics.
   *  The resize is PIL's bilinear filter, reproduced to the bit (see resizePil): a canvas resize differs enough to
   *  change some captions. */
  private pixels(img: HTMLImageElement): Ort.Tensor {
    const c = document.createElement('canvas')
    c.width = img.naturalWidth
    c.height = img.naturalHeight
    const ctx = c.getContext('2d', { willReadFrequently: true })
    if (!ctx) throw new Error('no 2D canvas')
    ctx.drawImage(img, 0, 0)
    const rgba = resizePil(ctx.getImageData(0, 0, c.width, c.height), 224, 224)
    const chw = new Float32Array(3 * 224 * 224)
    for (let i = 0; i < 224 * 224; i++)
      for (let ch = 0; ch < 3; ch++) chw[ch * 224 * 224 + i] = ((rgba[i * 4 + ch] ?? 0) / 255 - (MEAN[ch] ?? 0)) / (STD[ch] ?? 1)
    return new this.ort.Tensor('float32', chw, [1, 3, 224, 224])
  }

  private async step(memory: Ort.Tensor, seqs: number[][]): Promise<{ logp: Float32Array; attention: Float32Array; vocab: number }> {
    const B = seqs.length
    const T = seqs[0]?.length ?? 1
    const mem = new Float32Array(B * 49 * 512)
    for (let b = 0; b < B; b++) mem.set(memory.data as Float32Array, b * 49 * 512)
    const tokens = new BigInt64Array(seqs.flat().map((x) => BigInt(x)))
    const out = await this.decoder.run({
      memory: new this.ort.Tensor('float32', mem, [B, 49, 512]),
      tokens: new this.ort.Tensor('int64', tokens, [B, T]),
    })
    const logp = out.logp as Ort.Tensor
    return { logp: logp.data as Float32Array, attention: (out.attention as Ort.Tensor).data as Float32Array, vocab: logp.dims[1] ?? 0 }
  }

  /** Beam search of width 3 with a length penalty, the algorithm of CaptionDecoder.beam_search. */
  async caption(img: HTMLImageElement, beam = 3, maxLen = 30): Promise<Caption> {
    const memory = (await this.encoder.run({ image: this.pixels(img) })).memory as Ort.Tensor
    const norm = ([seq, s]: [number[], number]) => s / ((5 + seq.length - 1) / 6) ** 0.6
    let beams: [number[], number][] = [[[this.bos], 0]]
    const finished: [number[], number][] = []
    for (let t = 0; t < maxLen; t++) {
      const { logp, vocab } = await this.step(memory, beams.map(([s]) => s))
      const cands: [number[], number][] = []
      beams.forEach(([seq, score], b) => {
        const row = logp.subarray(b * vocab, (b + 1) * vocab)
        const top = Array.from(row.keys()).sort((i, j) => (row[j] ?? 0) - (row[i] ?? 0)).slice(0, beam)
        for (const i of top) cands.push([[...seq, i], score + (row[i] ?? 0)])
      })
      cands.sort((a, b) => b[1] - a[1])
      beams = []
      for (const c of cands) {
        ;(c[0][c[0].length - 1] === this.eos ? finished : beams).push(c)
        if (beams.length === beam) break
      }
      if (!beams.length || (finished.length >= beam && Math.max(...finished.map(norm)) >= Math.max(...beams.map(norm)))) break
    }
    const pool = finished.length ? finished : beams
    const best = pool.reduce((a, b) => (norm(b) > norm(a) ? b : a))[0].slice(1)
    const ids = best.includes(this.eos) ? best.slice(0, best.indexOf(this.eos)) : best
    // Where the decoder looked while writing each token: one step per prefix of the chosen caption.
    const words: Caption['words'] = []
    for (let t = 0; t < ids.length; t++) {
      const { attention } = await this.step(memory, [[this.bos, ...ids.slice(0, t)]])
      words.push({ piece: this.bpe.piece(ids[t] ?? 0).text.trim(), attention: Array.from(attention) })
    }
    return { text: this.bpe.decode(ids).trim(), words }
  }
}

// ---- PIL's Image.resize(BILINEAR), as torchvision's Resize calls it: separable triangle filter whose support grows
// with the reduction factor (antialiasing), 22-bit fixed-point coefficients, horizontal pass then vertical pass, each
// rounded and clipped to 8 bits. Ported from Pillow's src/libImaging/Resample.c.
const PRECISION_BITS = 32 - 8 - 2

function coefficients(inSize: number, outSize: number): { bounds: Int32Array; k: Int32Array; ksize: number } {
  const scale = inSize / outSize
  const filterscale = Math.max(scale, 1)
  const support = filterscale // bilinear support 1.0
  const ksize = Math.ceil(support) * 2 + 1
  const k = new Int32Array(outSize * ksize)
  const bounds = new Int32Array(outSize * 2)
  for (let xx = 0; xx < outSize; xx++) {
    const center = (xx + 0.5) * scale
    let xmin = Math.trunc(center - support + 0.5)
    if (xmin < 0) xmin = 0
    let xmax = Math.trunc(center + support + 0.5)
    if (xmax > inSize) xmax = inSize
    xmax -= xmin
    const w = new Float64Array(xmax)
    let ww = 0
    for (let x = 0; x < xmax; x++) {
      const t = Math.abs((x + xmin - center + 0.5) / filterscale)
      w[x] = t < 1 ? 1 - t : 0
      ww += w[x] ?? 0
    }
    for (let x = 0; x < xmax; x++) {
      const v = ww !== 0 ? (w[x] ?? 0) / ww : 0
      k[xx * ksize + x] = v < 0 ? Math.trunc(-0.5 + v * (1 << PRECISION_BITS)) : Math.trunc(0.5 + v * (1 << PRECISION_BITS))
    }
    bounds[xx * 2] = xmin
    bounds[xx * 2 + 1] = xmax
  }
  return { bounds, k, ksize }
}

const clip8 = (v: number) => (v >= 1 << (PRECISION_BITS + 8) ? 255 : v <= 0 ? 0 : Math.floor(v / (1 << PRECISION_BITS)))

export function resizePil(src: ImageData, outW: number, outH: number): Uint8ClampedArray {
  const { width: inW, height: inH, data } = src
  const half = 1 << (PRECISION_BITS - 1)
  // horizontal pass: inW -> outW, every row
  const h = coefficients(inW, outW)
  const tmp = new Uint8ClampedArray(outW * inH * 4)
  for (let y = 0; y < inH; y++)
    for (let xx = 0; xx < outW; xx++) {
      const xmin = h.bounds[xx * 2] ?? 0
      const xmax = h.bounds[xx * 2 + 1] ?? 0
      for (let ch = 0; ch < 4; ch++) {
        let ss = half
        for (let x = 0; x < xmax; x++) ss += (data[(y * inW + x + xmin) * 4 + ch] ?? 0) * (h.k[xx * h.ksize + x] ?? 0)
        tmp[(y * outW + xx) * 4 + ch] = clip8(ss)
      }
    }
  // vertical pass: inH -> outH
  const v = coefficients(inH, outH)
  const out = new Uint8ClampedArray(outW * outH * 4)
  for (let yy = 0; yy < outH; yy++) {
    const ymin = v.bounds[yy * 2] ?? 0
    const ymax = v.bounds[yy * 2 + 1] ?? 0
    for (let xx = 0; xx < outW; xx++)
      for (let ch = 0; ch < 4; ch++) {
        let ss = half
        for (let y = 0; y < ymax; y++) ss += (tmp[((y + ymin) * outW + xx) * 4 + ch] ?? 0) * (v.k[yy * v.ksize + y] ?? 0)
        out[(yy * outW + xx) * 4 + ch] = clip8(ss)
      }
  }
  return out
}
