import { useEffect, useMemo, useState } from 'react'
import type { Lang } from '../content/types'
import { formatNumber } from '../lib/i18n'
import { Bpe, type BpeData } from './bpe'

const T = {
  en: {
    title: 'Try it: the BPE tokenizer',
    intro:
      'Type any text. Two tokenizers of 4,096 tokens cut it into pieces: one trained on an English novel, one on a French one. Each colour is one token.',
    sample: 'Mr. Darcy found the overcrowded ballroom intolerable, but the dancing was unbelievably good.',
    label: 'Text to tokenize',
    trainedOn: { en: 'Trained on English', fr: 'Trained on French' },
    tokens: 'tokens',
    perToken: 'characters per token',
    loading: 'Loading the tokenizers…',
    failed: 'The tokenizers could not be loaded.',
    note: "Runs in your browser: a TypeScript port of the project's Python tokenizer, checked against it token for token on 254 texts. Nothing is sent anywhere.",
    try: 'Try:',
    partial: 'part of a character',
    legend: '‹C3 A9›: bytes of a character the tokenizer never merged (é is 2 bytes in UTF-8, an emoji 4). · stands for a space.',
  },
  fr: {
    title: 'Essayez : le tokenizer BPE',
    intro:
      "Tapez n'importe quel texte. Deux tokenizers de 4 096 tokens le découpent en morceaux : l'un entraîné sur un roman anglais, l'autre sur un roman français. Chaque couleur est un token.",
    sample: "Le comte de Monte-Cristo arriva à Marseille l'été dernier ; personne ne reconnut l'ancien marin.",
    label: 'Texte à découper',
    trainedOn: { en: "Entraîné sur l'anglais", fr: 'Entraîné sur le français' },
    tokens: 'tokens',
    perToken: 'caractères par token',
    loading: 'Chargement des tokenizers…',
    failed: "Les tokenizers n'ont pas pu être chargés.",
    note: "Tourne dans votre navigateur : un portage TypeScript du tokenizer Python du projet, vérifié token par token contre lui sur 254 textes. Rien n'est envoyé nulle part.",
    try: 'Essayer :',
    partial: "morceau d'un caractère",
    legend: "‹C3 A9› : les octets d'un caractère que le tokenizer n'a jamais fusionnés (é fait 2 octets en UTF-8, un emoji 4). · représente une espace.",
  },
}

const SAMPLES = [
  'The tokenizer splits unbelievably long words into known pieces.',
  "Le tokenizer découpe les mots qu'il connaît mal en morceaux.",
  'Antidisestablishmentarianism, 2024, naïve café 🙂',
]

const COLORS = ['bg-accent/15', 'bg-violet/15', 'bg-emerald-500/15', 'bg-amber-500/20', 'bg-rose-500/15']

function shown(piece: string): string {
  return piece.replace(/ /g, '·').replace(/\n/g, '↵').replace(/\t/g, '→')
}

export function BpeDemo({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [text, setText] = useState(t.sample)
  const [bpe, setBpe] = useState<Record<'en' | 'fr', Bpe> | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let live = true
    Promise.all(['en', 'fr'].map((l) => fetch(`/demos/bpe/${l}.json`).then((r) => r.json() as Promise<BpeData>)))
      .then(([en, fr]) => live && en && fr && setBpe({ en: new Bpe(en), fr: new Bpe(fr) }))
      .catch(() => live && setError(true))
    return () => {
      live = false
    }
  }, [])

  const results = useMemo(() => {
    if (!bpe) return null
    return (['en', 'fr'] as const).map((k) => {
      const ids = bpe[k].encode(text)
      return { k, ids, pieces: ids.map((i) => bpe[k].piece(i)) }
    })
  }, [bpe, text])

  const chars = [...text].length
  return (
    <section aria-labelledby="demo-bpe" className="rounded-2xl border border-accent/40 bg-accent/5 p-6 sm:p-8">
      <h2 id="demo-bpe" className="text-2xl font-bold">
        {t.title}
      </h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{t.intro}</p>
      <label htmlFor="bpe-input" className="eyebrow mt-6 block">
        {t.label}
      </label>
      <textarea
        id="bpe-input"
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 600))}
        rows={3}
        className="mt-2 w-full resize-y rounded-xl border border-line bg-surface p-3 text-ink focus:border-accent focus:outline-none"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-faint">{t.try}</span>
        {SAMPLES.map((s) => (
          <button key={s} type="button" onClick={() => setText(s)} className="chip hover:border-accent/60 hover:text-ink">
            {s.length > 28 ? `${s.slice(0, 28)}…` : s}
          </button>
        ))}
      </div>

      {error && <p className="mt-6 text-sm text-warn">{t.failed}</p>}
      {!error && !results && <p className="mt-6 text-sm text-faint">{t.loading}</p>}
      {results && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {results.map(({ k, ids, pieces }) => (
            <div key={k} className="min-w-0 rounded-xl border border-line bg-surface p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{t.trainedOn[k]}</p>
                <p className="metric text-sm text-muted">
                  <span className="text-lg font-medium text-ink">{ids.length}</span> {t.tokens} ·{' '}
                  {ids.length ? formatNumber(chars / ids.length, 1, lang) : '–'} {t.perToken}
                </p>
              </div>
              <p className="mt-3 flex flex-wrap gap-y-1 font-mono text-[0.8rem] leading-relaxed" lang="und">
                {pieces.map((p, i) => (
                  <span
                    key={i}
                    title={p.partial ? `id ${ids[i]} · ${t.partial}` : `id ${ids[i]}`}
                    className={`rounded px-0.5 ${p.partial ? 'text-[0.68rem] text-muted' : 'text-ink'} ${COLORS[i % COLORS.length]}`}
                  >
                    {p.partial ? `‹${p.text}›` : shown(p.text)}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      )}
      {results && <p className="mt-3 text-xs leading-relaxed text-faint">{t.legend}</p>}
      <p className="mt-3 text-xs leading-relaxed text-faint">{t.note}</p>
    </section>
  )
}
