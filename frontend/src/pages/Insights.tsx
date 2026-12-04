import { motion, useReducedMotion } from 'motion/react'
import { Lightbulb, Repeat2 } from 'lucide-react'
import type { Visibility } from '@/types'
import { sessions, specialties, themesByYear, visibilityLabels } from '@/data/sample'
import { CountUp, Reveal } from '@/components/fx/Reveal'
import { ScrambleText } from '@/components/fx/ScrambleText'
import { Surface } from '@/components/fx/Surface'
import { visibilityIcon } from '@/components/VisibilityBadge'
import { specialtyIcon } from '@/lib/specialty'

// What the sim team can only see once debriefs are kept: the lessons that come back, year after year.
export function Insights() {
  const { years, perYear, rows } = themesByYear(sessions)
  const debriefs = sessions.filter((s) => s.themes.length > 0).length
  const published = sessions.filter((s) => s.status === 'published')
  const top = rows.slice(0, 3)
  const thin = specialties
    .map((sp) => ({ sp, count: published.filter((s) => s.specialty === sp).length }))
    .filter((x) => x.count <= 1)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Sim team</p>
      <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
        Insights across <ScrambleText text="years" className="text-primary" />
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Patterns from {debriefs} debriefs, {years[0]} to {years.at(-1)}. Counted from the themes each debrief focused on; a starting point for
        the sim team's own judgement, not a verdict.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {top.map((t, i) => {
          const everyYear = t.counts.every((c) => c > 0)
          return (
            <Reveal key={t.name} delay={i * 0.08}>
              <Surface className="h-full p-5">
                <div className="flex items-baseline gap-1 font-display">
                  <span className="text-4xl font-extrabold">
                    <CountUp value={t.total} />
                  </span>
                  <span className="text-lg text-muted-foreground">of {debriefs}</span>
                </div>
                <h2 className="mt-1 font-bold">{t.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  debriefs raised it{everyYear ? `, in every year since ${years[0]}` : ''}.
                </p>
                {everyYear && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-coral-soft px-2.5 py-1 text-xs font-medium">
                    <Repeat2 className="size-3.5 text-coral" aria-hidden="true" /> Keeps coming back
                  </p>
                )}
              </Surface>
            </Reveal>
          )
        })}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_20rem]">
        {/* min-w-0 lets the grid column shrink, so a narrow screen scrolls the table instead of the page. */}
        <Reveal className="min-w-0">
          <ThemeGrid years={years} perYear={perYear} rows={rows} />
        </Reveal>

        <aside className="space-y-4">
          <Reveal>
            <div className="rounded-xl border bg-card p-5 shadow-soft">
              <h2 className="font-bold">In the student library</h2>
              <p className="mt-1 text-sm text-muted-foreground">{published.length} published cases, by who may see them.</p>
              <ul className="mt-4 space-y-3">
                {(Object.keys(visibilityLabels) as Visibility[]).map((v) => {
                  const Icon = visibilityIcon[v]
                  return (
                    <li key={v} className="flex items-center gap-3 text-sm">
                      <Icon className="size-4 text-primary" aria-hidden="true" />
                      <span className="flex-1">{visibilityLabels[v].short}</span>
                      <span className="font-display text-lg font-bold tabular-nums">{published.filter((s) => s.visibility === v).length}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>

          {thin.length > 0 && (
            <Reveal>
              <div className="rounded-xl border bg-card p-5 shadow-soft">
                <h2 className="flex items-center gap-2 font-bold">
                  <Lightbulb className="size-4 text-warning" aria-hidden="true" /> Where the library is thin
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {thin.map(({ sp, count }) => {
                    const Icon = specialtyIcon[sp]
                    return (
                      <li key={sp} className="flex items-center gap-2">
                        <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                        <span className="flex-1">{sp}</span>
                        <span className="text-muted-foreground">{count === 0 ? 'no cases' : '1 case'}</span>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">Ideas for next term's scenarios.</p>
              </div>
            </Reveal>
          )}
        </aside>
      </div>
    </div>
  )
}

// A heat grid as a real table: one row per theme, one column per year. Darker teal means more debriefs, and every
// cell also shows its number, so the colour is never the only way to read it.
function ThemeGrid({ years, perYear, rows }: ReturnType<typeof themesByYear>) {
  const reduce = useReducedMotion()
  const max = Math.max(...rows.flatMap((r) => r.counts), 1)
  const shade = (count: number) => (count === 0 ? 0 : 14 + Math.round((count / max) * 76))

  return (
    <div className="rounded-xl border bg-card p-5 shadow-soft sm:p-6">
      <h2 className="text-lg font-bold">Themes by year</h2>
      <p className="mt-1 text-sm text-muted-foreground">How many debriefs each year raised each theme.</p>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full border-separate border-spacing-[3px] text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th scope="col" className="pb-1 text-left font-medium">
                Theme
              </th>
              {years.map((y) => (
                <th key={y} scope="col" className="w-16 pb-1 font-medium sm:w-20">
                  {y}
                  <span className="block text-[10px] font-normal">{perYear.get(y)} debriefs</span>
                </th>
              ))}
              <th scope="col" className="w-14 pb-1 font-medium">
                All
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={r.name} className="group">
                <th scope="row" className="py-0.5 pr-3 text-left font-medium whitespace-nowrap group-hover:text-primary">
                  {r.name}
                </th>
                {r.counts.map((c, ci) => {
                  const pct = shade(c)
                  return (
                    <td key={years[ci]} className="p-0">
                      <motion.div
                        title={`${r.name}: ${c} of ${perYear.get(years[ci])} debriefs in ${years[ci]}`}
                        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (ri + ci) * 0.04, type: 'spring', stiffness: 260, damping: 22 }}
                        whileHover={reduce ? undefined : { scale: 1.08 }}
                        className="grid h-10 place-items-center rounded-md text-sm font-semibold tabular-nums"
                        style={{
                          background: pct ? `color-mix(in oklch, var(--primary) ${pct}%, var(--card))` : 'var(--muted)',
                          color: pct > 55 ? 'var(--primary-foreground)' : c === 0 ? 'var(--muted-foreground)' : 'var(--foreground)',
                        }}
                      >
                        {c}
                      </motion.div>
                    </td>
                  )
                })}
                <td className="text-center font-display font-bold tabular-nums">{r.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground" aria-hidden="true">
        <span>Fewer</span>
        <span
          className="h-2 w-28 rounded-full"
          style={{ background: 'linear-gradient(90deg, color-mix(in oklch, var(--primary) 14%, var(--card)), var(--primary))' }}
        />
        <span>More</span>
      </div>
    </div>
  )
}
