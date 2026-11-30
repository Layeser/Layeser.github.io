import { ArrowRight, Brain, Check, Code, Container, Database, Download, Eye, FileText, GraduationCap, Lock, ScrollText, ShieldCheck, Sparkles, Trophy, Wrench } from 'lucide-react'
import { useRef, useState } from 'react'
import { Rail } from '../components/Rail'
import { Github, Linkedin } from '../components/brand'
import { Link } from 'react-router-dom'
import { EmailActions, ExternalLink, MetricValue, Section, SectionTitle } from '../components/bits'
import { Layout } from '../components/Layout'
import { Rich } from '../components/Rich'
import { Seo } from '../components/Seo'
import { education, experience, skills } from '../content/career'
import { projects } from '../content/projects'
import { site } from '../content/site'
import type { Lang, Project } from '../content/types'
import { dictionaries, formatRange, homePath, projectPath, term } from '../lib/i18n'
import { typeset } from '../lib/typography'

const PROOF_ICONS = [Trophy, ScrollText, ShieldCheck]
const PROOF_TONES = ['bg-amber-500/15 text-amber-700 dark:text-amber-400', 'bg-violet/15 text-violet', 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400']

function Hero({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <div className="backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="gridlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div className="max-w-3xl">
          {site.availability.enabled && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {typeset(d.hero.availability, lang)}
            </p>
          )}
          <h1 id="hero-title" className="text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Sekou Kaba
          </h1>
          <p className="mt-4 font-mono text-sm uppercase tracking-[0.16em] text-accent">{d.hero.role}</p>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">{typeset(d.hero.line, lang)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`${homePath(lang)}#work`} className="btn-primary">
              {d.hero.ctaWork}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href={d.cv.href} download className="btn-ghost">
              <Download size={16} aria-hidden="true" />
              {d.cv.label}
            </a>
            <a href={site.github} className="btn-ghost" aria-label="GitHub">
              <Github size={16} aria-hidden="true" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href={site.linkedin} className="btn-ghost" aria-label="LinkedIn">
              <Linkedin size={16} aria-hidden="true" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a href={site.huggingface} className="btn-ghost" aria-label="Hugging Face">
              <span aria-hidden="true">🤗</span>
              <span className="hidden sm:inline">Hugging Face</span>
            </a>
          </div>
        </div>
        <div className="mx-auto w-56 sm:w-64 lg:w-72">
          <picture>
            <source srcSet="/portrait/sekou-kaba-sm.avif 400w, /portrait/sekou-kaba-lg.avif 561w" type="image/avif" sizes="(min-width: 1024px) 18rem, 16rem" />
            <source srcSet="/portrait/sekou-kaba-sm.webp 400w, /portrait/sekou-kaba-lg.webp 561w" type="image/webp" sizes="(min-width: 1024px) 18rem, 16rem" />
            <img
              src="/portrait/sekou-kaba-lg.jpg"
              width={561}
              height={630}
              alt={d.a11y.portraitAlt}
              fetchPriority="high"
              decoding="async"
              className="aspect-[561/630] w-full rounded-3xl border border-line object-cover shadow-2xl shadow-black/20"
            />
          </picture>
        </div>
      </div>
      <div className="shell relative pb-16">
        <ul className="ring grid gap-px overflow-hidden rounded-2xl sm:grid-cols-3">
          {d.hero.proofs.map((p, i) => {
            const Icon = PROOF_ICONS[i] ?? Trophy
            return (
              <li
                key={p.label}
                className="rise sweep relative flex items-start gap-4 overflow-hidden p-5 transition-colors hover:bg-raised/40"
                style={{ animationDelay: `${0.25 + i * 0.15}s` }}
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${PROOF_TONES[i] ?? ''}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="metric text-2xl font-medium text-ink">
                    <Rich text={p.value} lang={lang} />
                  </p>
                  <p className="mt-1 text-sm text-muted">{typeset(p.label, lang)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** A real run from the agent's evaluation (scenario "book_room"), replayed as it happened. */
function AgentTrace({ lang }: { lang: Lang }) {
  const step = 'flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-2.5 py-1'
  return (
    <figure className="flex h-full flex-col justify-center gap-1.5 p-3 font-mono text-[0.66rem] leading-snug" lang="en">
      <p className="self-end rounded-xl rounded-br-sm bg-accent/15 px-2.5 py-1.5 text-ink">Book the Verrière room on 2026-12-03 from 10:00 to 11:00.</p>
      <p className={step}>
        <Wrench size={12} aria-hidden="true" className="text-accent" />
        <span className="text-muted">room_availability</span>
        <Check size={12} aria-hidden="true" className="ml-auto text-emerald-500" />
      </p>
      <p className={step}>
        <Wrench size={12} aria-hidden="true" className="text-accent" />
        <span className="text-muted">book_room</span>
        <span className="ml-auto rounded bg-amber-500/15 px-1.5 text-amber-800 dark:text-amber-400">approved by Julien</span>
      </p>
      <p className="self-start rounded-xl rounded-bl-sm border border-line bg-surface px-2.5 py-1.5 text-ink">
        Done! The Verrière room (Lille) is booked for 2026-12-03 from 10:00 to 11:00 (booking #1).
      </p>
      <figcaption className="sr-only">{lang === 'fr' ? "Rejeu d'une exécution réelle de l'évaluation" : 'Replay of a real evaluation run'}</figcaption>
    </figure>
  )
}

function CardCover({ p, lang }: { p: Project; lang: Lang }) {
  const first = p.figures[0]
  const c: Project['cover'] =
    p.cover ?? (first ? { kind: 'figure', src: first.src, width: first.width, height: first.height, fit: 'contain' } : undefined)
  if (!c) return null
  const frame = 'h-44 overflow-hidden rounded-xl border border-line'
  if (c.kind === 'trace')
    return (
      <div className="h-44 overflow-hidden rounded-xl border border-line bg-raised/40">
        <AgentTrace lang={lang} />
      </div>
    )
  const fig = p.figures.find((f) => f.src === c.src)
  return (
    <div className={`${frame} ${c.fit === 'contain' ? 'bg-white p-2' : 'bg-raised'}`}>
      <picture>
        <source srcSet={`/figures/${c.src}.webp`} type="image/webp" />
        <img
          src={`/figures/${c.src}.png`}
          width={c.width}
          height={c.height}
          alt={fig ? fig.alt[lang] : ''}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${c.fit === 'contain' ? 'object-contain' : 'object-cover object-top'} transition-transform duration-500 group-hover:scale-[1.02]`}
        />
      </picture>
    </div>
  )
}

function ProjectCard({ p, lang }: { p: Project; lang: Lang }) {
  const d = dictionaries[lang]
  return (
    <li className="group relative flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-2.5rem)/3)]">
      <div className="mb-5">
        <CardCover p={p} lang={lang} />
      </div>
      <p className="eyebrow mb-2 flex items-center gap-2 !text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        {typeset(p.domain[lang], lang)}
        <span className="sr-only"> · {d.work.personal}</span>
        {p.demos && (
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 normal-case tracking-normal text-emerald-700 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
            {lang === 'fr' ? 'Démo en direct' : 'Live demo'}
          </span>
        )}
      </p>
      <h3 className="text-xl font-bold">
        <Link to={projectPath(lang, p.slug)} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
          {typeset(p.title[lang], lang)}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{typeset(p.line[lang], lang)}</p>
      <div className="mt-5">
        <MetricValue metric={p.headline} lang={lang} className="text-3xl font-medium text-ink" />
        <p className="mt-1 text-sm text-muted">
          <Rich text={p.headline.label[lang]} lang={lang} />
        </p>
        <p className="mt-0.5 font-mono text-xs text-faint">{typeset(p.headlineNote[lang], lang)}</p>
      </div>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={d.project.stack}>
        {p.stack.slice(0, 4).map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-5 text-sm font-semibold text-accent" aria-hidden="true">
        {d.work.read} <ArrowRight size={14} className="inline align-[-2px] transition-transform group-hover:translate-x-0.5" />
      </p>
    </li>
  )
}

function Work({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
  return (
    <Section id="work">
      <SectionTitle id="work" eyebrow="01" title={d.work.title} intro={d.work.intro} lang={lang} />
      <Rail lang={lang}>
        {ordered.map((p) => (
          <ProjectCard key={p.slug} p={p} lang={lang} />
        ))}
      </Rail>
    </Section>
  )
}

function ExperienceSection({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: React.KeyboardEvent) => {
    const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!delta) return
    e.preventDefault()
    const next = (active + delta + experience.length) % experience.length
    setActive(next)
    tabs.current[next]?.focus()
  }
  return (
    <Section id="experience" className="border-t border-line">
      <SectionTitle id="experience" eyebrow="02" title={d.experience.title} intro={d.experience.intro} lang={lang} />
      <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
        <div role="tablist" aria-orientation="vertical" aria-label={d.experience.title} onKeyDown={onKey} className="rail -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          {experience.map((x, i) => {
            const first = x.roles[x.roles.length - 1]
            const last = x.roles[0]
            return (
              <button
                key={x.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${x.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-left transition-colors lg:border-l-4 ${
                  i === active ? 'border-accent bg-accent/10' : 'border-line hover:border-accent/40 hover:bg-raised/50'
                }`}
              >
                <span className="block font-semibold text-ink">{typeset(x.org[lang].split(' — ')[0] ?? '', lang)}</span>
                <span className="metric mt-0.5 block text-xs text-muted">
                  {first && last ? formatRange(first.start, last.end, lang) : ''}
                </span>
              </button>
            )
          })}
        </div>
        {experience.map((x, i) => (
          <div
            key={x.id}
            role="tabpanel"
            id={`panel-${x.id}`}
            aria-labelledby={`tab-${x.id}`}
            hidden={i !== active}
            className="rise min-w-0 rounded-2xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl font-bold">{typeset(x.org[lang], lang)}</h3>
              <p className="font-mono text-xs text-faint">{typeset(x.place[lang], lang)}</p>
            </div>
            {x.roles.map((r) => (
              <div key={r.start} className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-semibold text-ink">{typeset(r.title[lang], lang)}</p>
                  <p className="metric text-sm text-muted">{formatRange(r.start, r.end, lang)}</p>
                </div>
                <ul className="mt-3 space-y-2 text-muted">
                  {r.bullets[lang].map((b) => (
                    <li key={b} className="relative pl-4 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-accent">
                      <Rich text={b} lang={lang} />
                    </li>
                  ))}
                </ul>
                {r.highlight && (
                  <p className="mt-4 rounded-xl border border-violet/30 bg-violet/5 px-4 py-3 text-sm">
                    <span className="eyebrow mr-2 !text-violet">{d.experience.research}</span>
                    <span className="text-muted">{typeset(r.highlight[lang], lang)}</span>
                  </p>
                )}
              </div>
            ))}
            {x.client && (
              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-line bg-raised/50 px-4 py-3 text-sm text-muted">
                <Lock size={14} aria-hidden="true" className="text-faint" />
                <span className="font-semibold text-ink">{d.experience.clientWork}</span>
                <span>· {typeset(x.client.note[lang], lang)}</span>
                <span>{typeset(d.experience.publicReconstruction, lang)}</span>
                <Link to={projectPath(lang, x.client.reconstructionSlug)} className="link">
                  FraudGuard
                </Link>
              </p>
            )}
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={d.experience.stack}>
              {x.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

const SKILL_ICONS = [Brain, Sparkles, Eye, Database, Container, Code]

function Skills({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  return (
    <Section id="skills" className="border-t border-line">
      <SectionTitle id="skills" eyebrow="03" title={d.skills.title} intro={d.skills.intro} lang={lang} />
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {skills.map((g, i) => {
          const Icon = SKILL_ICONS[i] ?? Code
          return (
            <div key={g.title.en} className="grid gap-3 p-5 transition-colors hover:bg-raised/30 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
              <h3 className="flex items-center gap-3 font-bold">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent" aria-hidden="true">
                  <Icon size={17} />
                </span>
                {typeset(g.title[lang], lang)}
              </h3>
              <ul className="flex flex-wrap items-center gap-1.5">
                {g.items.map((s) => (
                  <li key={term(s, 'en')} className="chip">
                    {term(s, lang)}
                  </li>
                ))}
                {g.notions?.map((s) => (
                  <li key={term(s, 'en')} className="chip-quiet" title={d.skills.notions}>
                    {term(s, lang)}
                  </li>
                ))}
                {g.inTraining?.map((s) => (
                  <li key={term(s, 'en')} className="chip-quiet" title={d.skills.inTraining}>
                    {term(s, lang)}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="chip-quiet">…</span> {d.skills.legend}
        </span>
        <span>
          <span className="font-semibold text-ink">{d.skills.languagesTitle}</span> — {typeset(d.skills.languages, lang)}
        </span>
      </p>
    </Section>
  )
}

function EducationAndAbout({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  return (
    <Section id="education" className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle id="education" eyebrow="04" title={d.education.title} lang={lang} />
          <ol className="relative space-y-6 border-l border-line pl-6">
            {education.map((e) => (
              <li key={e.school} className="relative">
                <span className="absolute -left-[33px] top-0.5 grid h-5 w-5 place-items-center rounded-full border border-line bg-surface text-accent" aria-hidden="true">
                  <GraduationCap size={11} />
                </span>
                <p className="font-bold">{e.school}</p>
                <p className="text-muted">{typeset(e.degree[lang], lang)}</p>
                <p className="mt-1 text-sm text-faint">
                  {typeset(e.place[lang], lang)} · <span className="metric">{formatRange(e.start, e.end, lang, e.endMonth)}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div id="about" className="scroll-mt-20">
          <SectionTitle id="about" eyebrow="05" title={d.about.title} lang={lang} />
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {d.about.paragraphs.map((p) => (
              <p key={p}>{typeset(p, lang)}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

function Contact({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  return (
    <Section id="contact" className="border-t border-line">
      <div className="card relative overflow-hidden p-8 sm:p-12">
        <div className="backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow mb-3">06 · {d.nav.contact}</p>
          <h2 id="contact-title" className="max-w-2xl text-3xl font-bold sm:text-4xl">
            {typeset(d.contact.text, lang)}
          </h2>
          <div className="mt-8">
            <EmailActions lang={lang} />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <ExternalLink href={site.linkedin} lang={lang}>
              LinkedIn
            </ExternalLink>
            <ExternalLink href={site.huggingface} lang={lang}>
              Hugging Face
            </ExternalLink>
            <ExternalLink href={site.github} lang={lang}>
              GitHub
            </ExternalLink>
            <a href={d.cv.href} download className="link">
              <FileText size={14} aria-hidden="true" className="mr-1 inline align-[-2px]" />
              {d.cv.label} <span className="text-faint">({d.cv.note})</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Home({ lang }: { lang: Lang }) {
  const d = dictionaries[lang]
  return (
    <Layout lang={lang}>
      <Seo lang={lang} title={d.meta.homeTitle} description={d.meta.homeDescription} path={homePath(lang)} alternates={{ en: '/en/', fr: '/fr/' }} />
      <Hero lang={lang} />
      <Work lang={lang} />
      <ExperienceSection lang={lang} />
      <Skills lang={lang} />
      <EducationAndAbout lang={lang} />
      <Contact lang={lang} />
    </Layout>
  )
}

export const EnHome = () => <Home lang="en" />
export const FrHome = () => <Home lang="fr" />
