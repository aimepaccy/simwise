import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Brain, LockKeyhole, Search, Sparkles, UserRound, X } from 'lucide-react'
import type { DebriefSession, Specialty } from '@/types'
import { demoStudent, hiddenCount, specialties, visibleTo } from '@/data/sample'
import { Surface } from '@/components/fx/Surface'
import { CountUp, Reveal } from '@/components/fx/Reveal'
import { ScrambleText } from '@/components/fx/ScrambleText'
import { VisibilityBadge } from '@/components/VisibilityBadge'
import { specialtyIcon } from '@/lib/specialty'
import { cn, formatDate } from '@/lib/utils'

const chip = (active: boolean) =>
  cn(
    'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
    active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground',
  )

function matches(s: DebriefSession, query: string) {
  if (!query) return true
  const haystack = [s.title, s.scenario, s.specialty, ...s.themes, s.output?.overview ?? '', ...(s.output?.teachingPoints.map((p) => p.text) ?? [])]
    .join(' ')
    .toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word))
}

// The student home: every case this student may see, searchable and filterable.
export function Library() {
  const cases = useMemo(() => visibleTo(demoStudent).sort((a, b) => b.date.localeCompare(a.date)), [])
  const hidden = hiddenCount(demoStudent)
  const [query, setQuery] = useState('')
  const [specialty, setSpecialty] = useState<Specialty | null>(null)
  const [year, setYear] = useState<number | null>(null)
  const [mine, setMine] = useState(false)
  const reduce = useReducedMotion()

  const years = [...new Set(cases.map((c) => Number(c.date.slice(0, 4))))].sort((a, b) => b - a)
  const shown = cases.filter(
    (c) =>
      matches(c, query.trim()) &&
      (!specialty || c.specialty === specialty) &&
      (!year || c.date.startsWith(String(year))) &&
      (!mine || c.classOf === demoStudent.classOf),
  )
  const filtered = Boolean(query || specialty || year || mine)
  const stats = [
    { label: 'cases you can open', value: cases.length },
    { label: 'from your own class', value: cases.filter((c) => c.classOf === demoStudent.classOf).length },
    { label: 'questions to revise with', value: cases.reduce((n, c) => n + (c.quiz?.length ?? 0), 0) },
  ]

  function clear() {
    setQuery('')
    setSpecialty(null)
    setYear(null)
    setMine(false)
  }

  return (
    <>
      <section className="hero-band text-hero-foreground">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-20 sm:pt-14">
          <p className="text-sm font-medium tracking-wide uppercase opacity-80">
            Year {demoStudent.yearOfStudy} · Class of {demoStudent.classOf}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl leading-tight font-extrabold sm:text-5xl">
            Every case, still <ScrambleText text="teaching" className="text-hero-accent" />.
          </h1>
          <p className="mt-3 max-w-2xl opacity-90 sm:text-lg">Debriefs from your sessions and earlier cohorts, turned into cases you can search and revise from.</p>
          <label className="relative mt-6 block max-w-2xl">
            <span className="sr-only">Search cases</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: sepsis, magnesium, closed-loop, silent chest..."
              className="h-13 w-full rounded-full border-0 bg-card pr-12 pl-12 text-base text-foreground shadow-lg outline-none placeholder:text-muted-foreground focus-visible:ring-4 focus-visible:ring-white/40"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label="Clear search">
                <X className="size-5" />
              </button>
            )}
          </label>
        </div>
      </section>

      <div className="mx-auto -mt-10 max-w-6xl px-4 pb-16">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <Surface className="p-4">
                <div className="font-display text-2xl font-bold sm:text-3xl">
                  <CountUp value={s.value} />
                </div>
                <div className="text-xs text-muted-foreground sm:text-sm">{s.label}</div>
              </Surface>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Filter by specialty">
            <button className={chip(!specialty)} aria-pressed={!specialty} onClick={() => setSpecialty(null)}>
              All specialties
            </button>
            {specialties
              .filter((sp) => cases.some((c) => c.specialty === sp))
              .map((sp) => {
                const Icon = specialtyIcon[sp]
                return (
                  <button key={sp} className={chip(specialty === sp)} aria-pressed={specialty === sp} onClick={() => setSpecialty(specialty === sp ? null : sp)}>
                    <Icon className="size-4" aria-hidden="true" /> {sp}
                  </button>
                )
              })}
          </div>
          <div className="-mx-4 flex flex-wrap items-center gap-2 px-4" role="group" aria-label="More filters">
            {years.map((y) => (
              <button key={y} className={chip(year === y)} aria-pressed={year === y} onClick={() => setYear(year === y ? null : y)}>
                {y}
              </button>
            ))}
            <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />
            <button className={chip(mine)} aria-pressed={mine} onClick={() => setMine(!mine)}>
              <UserRound className="size-4" aria-hidden="true" /> Run by my class
            </button>
            {filtered && (
              <button onClick={clear} className="ml-auto text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                Clear filters
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'case' : 'cases'}
          {filtered ? ' match' : ''}
        </p>

        <motion.ul layout={!reduce} className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((c) => (
              <motion.li
                key={c.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              >
                <CaseCard session={c} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {shown.length === 0 && (
          <div className="mt-4 rounded-xl border border-dashed p-8 text-center">
            <p className="font-medium">No case matches yet.</p>
            <p className="mt-1 text-sm text-muted-foreground">Try another word, or clear the filters.</p>
          </div>
        )}

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <Link to="/learn/revise" className="block rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
              <Surface tilt={3} className="p-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-coral text-coral-foreground">
                    <Brain className="size-6" aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold">Revise across cases</h2>
                    <p className="text-sm text-muted-foreground">Mixed questions by specialty, drawn from the teaching points. Built for finals.</p>
                  </div>
                  <ArrowRight className="size-5 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Surface>
            </Link>
          </Reveal>
          {hidden > 0 && (
            <Reveal className="flex items-center gap-3 rounded-xl border border-dashed p-5 text-sm text-muted-foreground lg:max-w-xs">
              <LockKeyhole className="size-5 shrink-0" aria-hidden="true" />
              <span>
                {hidden} more {hidden === 1 ? 'case is' : 'cases are'} kept within {hidden === 1 ? 'its' : 'their'} own cohort by the sim team.
              </span>
            </Reveal>
          )}
        </div>
      </div>
    </>
  )
}

function CaseCard({ session: s }: { session: DebriefSession }) {
  const Icon = specialtyIcon[s.specialty]
  const yours = s.classOf === demoStudent.classOf
  return (
    <Link to={`/learn/cases/${s.id}`} className="block h-full rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
      <Surface className="h-full p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="grid size-7 place-items-center rounded-lg bg-accent text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <span className="font-medium">{s.specialty}</span>
          {yours && (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-coral-soft px-2 py-0.5 text-[11px] font-semibold text-foreground">
              <Sparkles className="size-3 text-coral" aria-hidden="true" /> Your class
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg leading-snug font-bold">{s.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{s.scenario}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {s.themes.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
          <span>
            Year {s.yearOfStudy} · {formatDate(s.date)}
          </span>
          <VisibilityBadge visibility={s.visibility} />
        </div>
      </Surface>
    </Link>
  )
}
