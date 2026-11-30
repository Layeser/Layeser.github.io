"""Export the BPE tokenizers of ai-portfolio/ml-from-scratch for the in-browser demo. Read-only on the portfolio.

    ~/masterds/ai-portfolio/.venv/bin/python scripts/demos/export_bpe.py

Trains two tokenizers of 4,096 tokens with the portfolio's own BPETokenizer (English: Pride and Prejudice; French:
Le Comte de Monte-Cristo, first 80 %, the split of docs/bpe_tokenizer.md), and writes, for each, the merges and a
golden file: sentences with the ids the Python code gives, which the TypeScript port must reproduce exactly.
"""

import json
import sys
from pathlib import Path

PORTFOLIO = Path.home() / "masterds/ai-portfolio/ml-from-scratch"
sys.path[:0] = [str(PORTFOLIO / "src"), str(PORTFOLIO / "scripts")]

from make_bpe_figures import book  # noqa: E402  (the portfolio's own corpus loader)
from mlscratch.nlp.bpe import BPETokenizer  # noqa: E402

OUT = Path(__file__).resolve().parents[2] / "public" / "demos" / "bpe"
GOLDEN = Path(__file__).resolve().parents[2] / "qa" / "bpe_golden.json"
SENTENCES = [
    "Mr. Darcy found the unbelievably overcrowded ballroom intolerable.",
    "Le comte de Monte-Cristo arriva à Marseille l'été dernier, déjà célèbre.",
    "Tokenizers split text into pieces: 1999, 2024 and 42 tokens!",
    "naïve café — ça marche ?  Oui.\n\nNew paragraph\twith a tab.",
    "日本語のテキスト and emoji 🙂🚀 are still encoded, byte by byte.",
    "I'd say it's what they've done; we'll see, you're right, I'm sure.",
    "",
]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    fr = book("fr_montecristo")
    corpora = {"en": book("en_pride"), "fr": fr[: int(0.8 * len(fr))]}
    # Real text the tokenizers never saw: 60 paragraphs of an unseen English book and of the held-out French part.
    unseen = {"en": book("en_holmes"), "fr": fr[int(0.8 * len(fr)):]}
    samples = {k: [p for p in v.split("\n\n") if p.strip()][10:70] for k, v in unseen.items()}
    golden = {}
    for lang, text in corpora.items():
        tok = BPETokenizer().train(text, 4096)
        (OUT / f"{lang}.json").write_text(json.dumps({"pattern": tok.pattern, "merges": [list(p) for p in tok.merges]},
                                                     separators=(",", ":")))
        golden[lang] = [{"text": s, "ids": tok.encode(s)} for s in SENTENCES + samples["en"] + samples["fr"]]
        print(lang, "vocab", tok.vocab_size, "merges", len(tok.merges))
    GOLDEN.write_text(json.dumps(golden, ensure_ascii=False) + "\n")
    print("wrote", OUT, "and", GOLDEN)


if __name__ == "__main__":
    main()
