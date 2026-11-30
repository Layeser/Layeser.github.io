"""Export the image-captioning model of ai-portfolio/ml-from-scratch to ONNX for the in-browser demo.

    ~/masterds/ai-portfolio/.venv/bin/python scripts/demos/export_captioning.py

Read-only on the portfolio: it loads the trained model (outputs/captioning/captioner.pt) with the portfolio's own
classes and writes, under public/demos/captioning/:
  encoder.onnx  photo (1, 3, 224, 224) -> memory (1, 49, 512): ResNet-50 regions, projected, with their positions
  decoder.onnx  memory (B, 49, 512), tokens (B, T) -> log-probabilities of the next token (B, V) and the
                cross-attention of the last layer for that step (B, 49), averaged over heads
  tokenizer.json  the caption BPE (merges and special ids)
Both store their weights in float16 and compute in float32. The script then checks the ONNX
pipeline against PyTorch on test photos and writes the agreement to qa/captioning_check.json.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import torch
from torch import nn

PORTFOLIO = Path.home() / "masterds/ai-portfolio/ml-from-scratch"
sys.path.insert(0, str(PORTFOLIO / "src"))

from mlscratch.captioning.bleu import corpus_bleu
from mlscratch.captioning.data import DATA, load_captions, load_split
from mlscratch.captioning.model import ImageEncoder, image_transform
from mlscratch.captioning.train import Captioner

SITE = Path(__file__).resolve().parents[2]
OUT = SITE / "public" / "demos" / "captioning"
TMP = SITE / "qa" / "_onnx_tmp"


class Encoder(nn.Module):
    def __init__(self, enc: ImageEncoder, dec):
        super().__init__()
        self.body, self.dec = enc.body, dec

    def forward(self, image):
        grid = self.body(image).flatten(2).transpose(1, 2)  # (1, 49, 2048)
        return self.dec.memory(grid)  # (1, 49, 512)


def attention(mha: nn.MultiheadAttention, q_in, kv_in, mask=None):
    """nn.MultiheadAttention written out with its own weights (batch_first, one projection matrix): exportable."""
    d, h = mha.embed_dim, mha.num_heads
    w, b = mha.in_proj_weight, mha.in_proj_bias
    q = nn.functional.linear(q_in, w[:d], b[:d])
    k = nn.functional.linear(kv_in, w[d : 2 * d], b[d : 2 * d])
    v = nn.functional.linear(kv_in, w[2 * d :], b[2 * d :])
    B, T = q_in.shape[0], q_in.shape[1]
    q, k, v = (t.reshape(B, -1, h, d // h).transpose(1, 2) for t in (q, k, v))  # (B, h, len, d/h)
    scores = q @ k.transpose(-2, -1) / (d // h) ** 0.5
    if mask is not None:
        scores = scores + mask
    att = scores.softmax(-1)  # (B, h, T, S)
    out = (att @ v).transpose(1, 2).reshape(B, T, d)
    return mha.out_proj(out), att.mean(1)  # weights averaged over heads, as average_attn_weights=True


class Decoder(nn.Module):
    """One decoding step of CaptionDecoder.decode, written out layer by layer with the model's own weights
    (post-norm layers, ReLU, no final norm), plus the last layer's cross-attention for the newest token."""

    def __init__(self, dec):
        super().__init__()
        self.dec = dec
        assert dec.decoder.norm is None and not dec.decoder.layers[0].norm_first

    def forward(self, memory, tokens):
        dec = self.dec
        T = tokens.shape[1]
        x = dec.pos(dec.emb(tokens) * dec.d_model**0.5)
        causal = torch.triu(torch.full((T, T), float("-inf")), diagonal=1)
        for layer in dec.decoder.layers:
            x = layer.norm1(x + attention(layer.self_attn, x, x, causal)[0])
            ca, w = attention(layer.multihead_attn, x, memory)
            x = layer.norm2(x + ca)
            x = layer.norm3(x + layer.linear2(torch.relu(layer.linear1(x))))
        return dec.proj(x)[:, -1].log_softmax(-1), w[:, -1]


def fp16_weights(src: Path, dst: Path) -> None:
    import onnx
    from onnx import TensorProto, helper, numpy_helper

    m = onnx.load(str(src))
    casts = []
    for init in list(m.graph.initializer):
        arr = numpy_helper.to_array(init)
        if arr.dtype == np.float32 and arr.size > 1024:
            half = numpy_helper.from_array(arr.astype(np.float16), init.name + "_fp16")
            m.graph.initializer.remove(init)
            m.graph.initializer.append(half)
            casts.append(helper.make_node("Cast", [half.name], [init.name], to=TensorProto.FLOAT))
    for c in reversed(casts):
        m.graph.node.insert(0, c)
    onnx.save(m, str(dst))


def export(cap: Captioner) -> None:
    TMP.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    dec = cap.model.cpu().eval()
    enc = Encoder(ImageEncoder(), dec).eval()
    step = Decoder(dec).eval()
    with torch.no_grad():  # the written-out step must compute exactly what the model computes
        mem, toks = dec.memory(torch.randn(3, 49, 2048)), torch.randint(3, 2000, (3, 7))
        ref = dec.decode(mem, toks)[:, -1].log_softmax(-1)
        ref_att = dec.cross_attention(torch.randn(1, 49, 2048), toks[:1])  # shape only, from the portfolio's method
        logp, att = step(mem, toks)
        assert att.shape == (3, ref_att.shape[2])
        assert torch.allclose(ref, logp, atol=1e-4), (ref - logp).abs().max()
        print("written-out step == model.decode, max abs diff", float((ref - logp).abs().max()))
    with torch.no_grad():
        torch.onnx.export(enc, torch.randn(1, 3, 224, 224), TMP / "encoder.onnx", input_names=["image"],
                          output_names=["memory"], opset_version=17, dynamo=False)
        # The legacy exporter bakes the caption length into the attention reshapes; torch.export keeps it symbolic.
        batch, length = torch.export.Dim("B", min=1, max=8), torch.export.Dim("T", min=1, max=40)
        torch.onnx.export(step, (torch.randn(2, 49, 512), torch.ones(2, 5, dtype=torch.long)), TMP / "decoder.onnx",
                          input_names=["memory", "tokens"], output_names=["logp", "attention"], opset_version=18,
                          dynamic_shapes={"memory": {0: batch}, "tokens": {0: batch, 1: length}}, dynamo=True,
                          external_data=False)

    # Weights stored in float16 and cast back to float32 when the model loads: the download is halved and the
    # computation stays in float32, so the browser computes what this script checks. (Tried and rejected: int8. Static
    # int8 for the encoder kept only 19 of 60 captions identical to PyTorch; dynamic int8 for the decoder kept 57 of 60
    # here, but its integer kernels differ between x86 and WebAssembly, so browser captions drifted further.)
    for name in ("encoder.onnx", "decoder.onnx"):
        fp16_weights(TMP / name, OUT / name)
    tok = cap.tokenizer
    (OUT / "tokenizer.json").write_text(json.dumps({"pattern": tok.pattern, "merges": [list(p) for p in tok.merges],
                                                    "special": tok.special}, separators=(",", ":")))
    for f in ("encoder.onnx", "decoder.onnx", "tokenizer.json"):
        print(f"{f}: {(OUT / f).stat().st_size / 1e6:.1f} MB")


# ------------------------------------------------------------------------------------- check against PyTorch

def onnx_caption(enc_s, dec_s, image: np.ndarray, bos: int, eos: int, beam: int = 3, max_len: int = 30):
    """Beam search on the ONNX models, the same algorithm as CaptionDecoder.beam_search."""
    mem = enc_s.run(None, {"image": image})[0]

    def norm(c):
        return c[1] / (((5 + len(c[0]) - 1) / 6) ** 0.6)

    beams, finished = [([bos], 0.0)], []
    for _ in range(max_len):
        toks = np.array([s for s, _ in beams], dtype=np.int64)
        logp = dec_s.run(None, {"memory": np.repeat(mem, len(beams), 0), "tokens": toks})[0]
        cands = []
        for (seq, score), row in zip(beams, logp, strict=True):
            top = np.argsort(-row)[:beam]
            cands += [(seq + [int(i)], score + float(row[i])) for i in top]
        cands.sort(key=lambda c: c[1], reverse=True)
        beams = []
        for seq, score in cands:
            (finished if seq[-1] == eos else beams).append((seq, score))
            if len(beams) == beam:
                break
        if not beams or (len(finished) >= beam and max(map(norm, finished)) >= max(map(norm, beams))):
            break
    best = max(finished or beams, key=norm)[0][1:]
    return best[: best.index(eos)] if eos in best else best


def check(cap: Captioner, n: int = 200) -> None:
    import onnxruntime as ort
    from PIL import Image

    enc_s = ort.InferenceSession(str(OUT / "encoder.onnx"))
    dec_s = ort.InferenceSession(str(OUT / "decoder.onnx"))
    _, bos, eos = cap.ids()
    tf, encoder = image_transform(), ImageEncoder().eval()
    caps = load_captions()
    names = load_split("test")[:n]
    ref_torch, ref_onnx, refs = [], [], []
    for name in names:
        x = tf(Image.open(DATA / "Flicker8k_Dataset" / name).convert("RGB"))[None]
        with torch.no_grad():
            ref_torch.append(cap.captions(encoder(x), beam_size=3)[0])
        ids = onnx_caption(enc_s, dec_s, x.numpy(), bos, eos)
        ref_onnx.append(cap.tokenizer.decode(ids).strip())
        refs.append([c.split() for c in caps[name]])
    same = sum(a == b for a, b in zip(ref_torch, ref_onnx, strict=True))
    res = {"photos": n, "identical_captions": same,
           "bleu4_pytorch": round(100 * corpus_bleu([c.split() for c in ref_torch], refs), 1),
           "bleu4_onnx": round(100 * corpus_bleu([c.split() for c in ref_onnx], refs), 1),
           "examples": [{"image": a, "pytorch": b, "onnx": c} for a, b, c in zip(names[:8], ref_torch, ref_onnx, strict=False)]}
    (SITE / "qa" / "captioning_check.json").write_text(json.dumps(res, indent=1) + "\n")
    print({k: v for k, v in res.items() if k != "examples"})


if __name__ == "__main__":
    captioner = Captioner.load(PORTFOLIO / "outputs/captioning/captioner.pt", device="cpu")
    if "--check-only" not in sys.argv:
        export(captioner)
    check(Captioner.load(PORTFOLIO / "outputs/captioning/captioner.pt", device="cpu"))
