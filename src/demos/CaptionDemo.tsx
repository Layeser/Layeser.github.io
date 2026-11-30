import { useRef, useState } from 'react'
import type { Lang } from '../content/types'
import { formatNumber } from '../lib/i18n'
import type { Caption, Captioner } from './captioner'

const SAMPLES = [
  { file: 'surfer', author: 'Jeremy Bishop' },
  { file: 'climber', author: 'Mars Williams' },
  { file: 'football', author: 'Nathan Shively' },
  { file: 'beach', author: 'Daria Nepriakhina' },
]

const T = {
  en: {
    title: 'Try it: caption a photo',
    intro:
      'Pick a photo or use your own. The model trained on Flickr8k writes a caption, then shows where it looked for each word. Click a word.',
    pick: 'Sample photos',
    upload: 'Use my photo',
    loading: 'Downloading the model (about 80 MB, once)…',
    preparing: 'Starting the model…',
    thinking: 'Writing the caption…',
    failed: 'The model could not run in this browser.',
    looked: 'Where it looked while writing',
    seconds: 's on your device',
    note: "Runs in your browser with ONNX Runtime: the project's model exported to ONNX, weights stored in 16 bits, computed in 32. On 200 test photos, 196 captions are identical to PyTorch's and BLEU-4 is the same (21.4). Your photo never leaves your device.",
    credits: 'Sample photos: Unsplash via Wikimedia Commons, CC0',
    limits: 'Trained on 6,000 photos of people and animals: it miscounts, and it describes everything else with the words it knows.',
  },
  fr: {
    title: 'Essayez : légender une photo',
    intro:
      "Choisissez une photo ou utilisez la vôtre. Le modèle entraîné sur Flickr8k écrit une légende, puis montre où il a regardé pour chaque mot. Cliquez sur un mot.",
    pick: "Photos d'exemple",
    upload: 'Utiliser ma photo',
    loading: 'Téléchargement du modèle (environ 80 Mo, une seule fois)…',
    preparing: 'Démarrage du modèle…',
    thinking: 'Écriture de la légende…',
    failed: "Le modèle n'a pas pu tourner dans ce navigateur.",
    looked: "Où il a regardé en écrivant",
    seconds: 's sur votre appareil',
    note: "Tourne dans votre navigateur avec ONNX Runtime : le modèle du projet exporté en ONNX, poids stockés sur 16 bits, calculs sur 32. Sur 200 photos de test, 196 légendes sont identiques à celles de PyTorch et le BLEU-4 est le même (21,4). Votre photo ne quitte jamais votre appareil.",
    credits: "Photos d'exemple : Unsplash via Wikimedia Commons, CC0",
    limits: "Entraîné sur 6 000 photos de personnes et d'animaux : il compte mal, et décrit tout le reste avec les mots qu'il connaît.",
  },
}

let shared: Promise<Captioner> | null = null // one download per page, whichever button starts it

export function CaptionDemo({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [src, setSrc] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'preparing' | 'thinking' | 'done' | 'error'>('idle')
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<Caption | null>(null)
  const [word, setWord] = useState(0)
  const [ms, setMs] = useState(0)
  const imgRef = useRef<HTMLImageElement>(null)

  async function run(url: string) {
    setSrc(url)
    setResult(null)
    try {
      if (!shared) {
        setStatus('loading')
        const { Captioner } = await import('./captioner')
        shared = Captioner.load((loaded, total) => {
          setProgress(Math.min(1, loaded / total))
          if (loaded >= total) setStatus('preparing')
        })
      }
      const captioner = await shared
      const img = new Image()
      img.src = url
      await img.decode()
      setStatus('thinking')
      const t0 = performance.now()
      const c = await captioner.caption(img)
      setMs(performance.now() - t0)
      setResult(c)
      setWord(0)
      setStatus('done')
    } catch {
      shared = null
      setStatus('error')
    }
  }

  const att = result?.words[word]?.attention
  const max = att ? Math.max(...att) : 1
  const busy = status === 'loading' || status === 'preparing' || status === 'thinking'
  return (
    <section aria-labelledby="demo-caption" className="rounded-2xl border border-accent/40 bg-accent/5 p-6 sm:p-8">
      <h2 id="demo-caption" className="text-2xl font-bold">
        {t.title}
      </h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">{t.intro}</p>

      <p className="eyebrow mt-6">{t.pick}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {SAMPLES.map((s) => (
          <button
            key={s.file}
            type="button"
            disabled={busy}
            onClick={() => run(`/demos/captioning/samples/${s.file}.jpg`)}
            className="overflow-hidden rounded-lg border border-line transition hover:border-accent disabled:opacity-50"
          >
            <img src={`/demos/captioning/samples/${s.file}.jpg`} alt={`${s.file} (${s.author})`} width={96} height={64} loading="lazy" className="h-16 w-24 object-cover" />
          </button>
        ))}
        <label className={`btn-ghost cursor-pointer ${busy ? 'pointer-events-none opacity-50' : ''}`}>
          {t.upload}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) run(URL.createObjectURL(f))
            }}
          />
        </label>
      </div>

      {src && (
        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,20rem)_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-raised">
            <img ref={imgRef} src={src} alt="" className="h-full w-full object-fill" />
            {att && (
              <div className="absolute inset-0 grid grid-cols-7 grid-rows-7" aria-hidden="true">
                {att.map((a, i) => (
                  <div key={i} style={{ backgroundColor: `rgba(6, 9, 17, ${0.78 * (1 - a / max)})` }} />
                ))}
              </div>
            )}
          </div>
          <div className="min-w-0" aria-live="polite">
            {status === 'loading' && (
              <div>
                <p className="text-sm text-muted">{t.loading}</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                  <div className="h-full bg-accent transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
                </div>
              </div>
            )}
            {status === 'preparing' && <p className="text-sm text-muted">{t.preparing}</p>}
            {status === 'thinking' && <p className="text-sm text-muted">{t.thinking}</p>}
            {status === 'error' && <p className="text-sm text-warn">{t.failed}</p>}
            {result && (
              <>
                <p className="text-2xl font-semibold leading-snug" lang="en">
                  “{result.text}”
                </p>
                <p className="metric mt-2 text-xs text-faint">
                  {formatNumber(ms / 1000, 1, lang)} {t.seconds}
                </p>
                <p className="eyebrow mt-6">{t.looked}</p>
                <div className="mt-2 flex flex-wrap gap-1.5" lang="en">
                  {result.words.map((w, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={i === word}
                      onClick={() => setWord(i)}
                      onMouseEnter={() => setWord(i)}
                      className={`rounded-md border px-2 py-1 font-mono text-sm ${i === word ? 'border-accent bg-accent/15 text-ink' : 'border-line text-muted hover:text-ink'}`}
                    >
                      {w.piece || '·'}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-faint">{t.limits}</p>
              </>
            )}
          </div>
        </div>
      )}
      <p className="mt-5 text-xs leading-relaxed text-faint">{t.note}</p>
      <p className="mt-1 text-xs text-faint">{t.credits}</p>
    </section>
  )
}
