import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Brain, Play } from 'lucide-react'
import type { Specialty } from '@/types'
import { demoStudent, specialties, visibleTo } from '@/data/sample'
import { Quiz, type QuizItem } from '@/components/Quiz'
import { ScrambleText } from '@/components/fx/ScrambleText'
import { Surface } from '@/components/fx/Surface'
import { Button } from '@/components/ui/button'
import { specialtyIcon } from '@/lib/specialty'
import { cn } from '@/lib/utils'

const lengths = [5, 10, 0] as const

type Item = QuizItem & { specialty: Specialty }

function shuffle<T>(list: T[]) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Final-year revision: questions mixed across every case the student can see, by specialty.
export function Revise() {
  const pool = useMemo<Item[]>(
    () => visibleTo(demoStudent).flatMap((s) => (s.quiz ?? []).map((q) => ({ ...q, caseId: s.id, caseTitle: s.title, specialty: s.specialty }))),
    [],
  )
  const available = specialties.filter((sp) => pool.some((q) => q.specialty === sp))
  const [picked, setPicked] = useState<Specialty[]>([])
  const [length, setLength] = useState<(typeof lengths)[number]>(10)
  const [round, setRound] = useState<QuizItem[] | null>(null)

  const inScope = pool.filter((q) => picked.length === 0 || picked.includes(q.specialty))
  const caseCount = new Set(inScope.map((q) => q.caseId)).size

  function toggle(sp: Specialty) {
    setPicked(picked.includes(sp) ? picked.filter((p) => p !== sp) : [...picked, sp])
  }

  function start() {
    const mixed = shuffle(inScope)
    setRound(length ? mixed.slice(0, length) : mixed)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <AnimatePresence mode="wait" initial={false}>
        {round ? (
          <motion.div key="round" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            <button onClick={() => setRound(null)} className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" /> Choose topics again
            </button>
            <Quiz items={round} showCase onRestart={start} />
          </motion.div>
        ) : (
          <motion.div key="setup" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
            <span className="grid size-12 place-items-center rounded-xl bg-coral text-coral-foreground">
              <Brain className="size-6" aria-hidden="true" />
            </span>
            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              <ScrambleText text="Revise" className="text-primary" /> across cases
            </h1>
            <p className="mt-2 text-muted-foreground">
              Questions from the teaching points of past sessions, mixed together. Each one names its case, and the end lists the cases worth a
              second look.
            </p>

            <Surface tilt={2} className="mt-8 p-5 sm:p-6">
              <h2 className="font-bold">Specialties</h2>
              <p className="text-sm text-muted-foreground">Pick any, or none for everything.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {available.map((sp) => {
                  const Icon = specialtyIcon[sp]
                  const on = picked.includes(sp)
                  return (
                    <button
                      key={sp}
                      onClick={() => toggle(sp)}
                      aria-pressed={on}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                        on ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary/50',
                      )}
                    >
                      <Icon className="size-4" aria-hidden="true" /> {sp}
                    </button>
                  )
                })}
              </div>

              <h2 className="mt-6 font-bold">How many questions</h2>
              <div className="mt-3 flex gap-1 rounded-full bg-muted p-1" role="radiogroup" aria-label="How many questions">
                {lengths.map((n) => (
                  <button
                    key={n}
                    role="radio"
                    aria-checked={length === n}
                    onClick={() => setLength(n)}
                    className={cn('relative flex-1 rounded-full px-3 py-1.5 text-sm font-medium', length === n ? 'text-foreground' : 'text-muted-foreground')}
                  >
                    {length === n && <motion.span layoutId="length-pill" className="absolute inset-0 rounded-full bg-card shadow-soft" />}
                    <span className="relative">{n === 0 ? 'All' : n}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                <p className="text-sm text-muted-foreground">
                  {inScope.length} questions from {caseCount} {caseCount === 1 ? 'case' : 'cases'}
                </p>
                <Button size="lg" onClick={start} disabled={inScope.length === 0} className="rounded-full bg-coral text-coral-foreground hover:bg-coral/90">
                  <Play /> Start
                </Button>
              </div>
            </Surface>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
