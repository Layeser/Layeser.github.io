// Byte-level BPE encoder: a TypeScript port of ai-portfolio/ml-from-scratch/src/mlscratch/nlp/bpe.py (encode/decode
// only; training stays in Python). qa/bpe_test.mjs checks that it gives exactly the ids of the Python code.

export interface BpeData {
  pattern: string
  merges: [number, number][]
}

export class Bpe {
  private ranks = new Map<number, number>() // pair key -> merged token id; a lower id was learned earlier
  private vocab: Uint8Array[] = []
  private split: RegExp
  private cache = new Map<string, number[]>()

  constructor(data: BpeData) {
    for (let i = 0; i < 256; i++) this.vocab.push(Uint8Array.of(i))
    data.merges.forEach(([a, b], k) => {
      const id = 256 + k
      this.ranks.set(a * 65536 + b, id)
      const va = this.vocab[a] as Uint8Array
      const vb = this.vocab[b] as Uint8Array
      const v = new Uint8Array(va.length + vb.length)
      v.set(va)
      v.set(vb, va.length)
      this.vocab.push(v)
    })
    this.split = new RegExp(data.pattern, 'gu') // \p{L} and \p{N} need the unicode flag
  }

  get size(): number {
    return this.vocab.length
  }

  private encodeChunk(chunk: string): number[] {
    const hit = this.cache.get(chunk)
    if (hit) return hit
    let ids = Array.from(new TextEncoder().encode(chunk))
    while (ids.length > 1) {
      // the pair learned first among those present, as in training
      let best = -1
      let bestId = Infinity
      for (let i = 0; i + 1 < ids.length; i++) {
        const id = this.ranks.get((ids[i] as number) * 65536 + (ids[i + 1] as number))
        if (id !== undefined && id < bestId) {
          bestId = id
          best = i
        }
      }
      if (best < 0) break
      const [a, b] = [ids[best], ids[best + 1]]
      const out: number[] = []
      for (let i = 0; i < ids.length; i++) {
        if (i + 1 < ids.length && ids[i] === a && ids[i + 1] === b) {
          out.push(bestId)
          i++
        } else out.push(ids[i] as number)
      }
      ids = out
    }
    this.cache.set(chunk, ids)
    return ids
  }

  encode(text: string): number[] {
    const ids: number[] = []
    for (const m of text.matchAll(this.split)) ids.push(...this.encodeChunk(m[0]))
    return ids
  }

  /** One token for display: its text, or its bytes in hexadecimal when it holds only part of a character. */
  piece(id: number): { text: string; partial: boolean } {
    const bytes = this.vocab[id] ?? new Uint8Array()
    try {
      return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), partial: false }
    } catch {
      return { text: Array.from(bytes, (x) => x.toString(16).toUpperCase().padStart(2, '0')).join(' '), partial: true }
    }
  }

  decode(ids: number[]): string {
    const parts = ids.map((i) => this.vocab[i] ?? new Uint8Array())
    const all = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
    let off = 0
    for (const p of parts) {
      all.set(p, off)
      off += p.length
    }
    return new TextDecoder().decode(all)
  }
}
