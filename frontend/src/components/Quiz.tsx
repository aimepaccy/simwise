import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import type { QuizQuestion } from '@/types'
import { Button } from '@/components/ui/button'
import { CountUp } from '@/components/fx/Reveal'
import { cn } from '@/lib/utils'

export type QuizItem = QuizQuestion & { caseId: string; caseTitle: string }

type Props = {
  items: QuizItem[]
  /** In mixed revision, each question names its case and missed ones link back to it. */
  showCase?: boolean
  onRestart?: () => void
}

// One question at a time: pick an answer, see why, move on. A score and the cases to revisit at the end.
export function Quiz({ items, showCase = false, onRestart }: Props) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [results, setResults] = useState<boolean[]>([])
  const reduce = useReducedMotion()

  const done = results.length === items.length && picked === null
  const item = items[index]

  function pick(option: number) {
    if (picked !== null) return
    setPicked(option)
    setResults([...results, option === item.answer])
  }

  function next() {
    setPicked(null)
    setIndex(index + 1)
  }

  function restart() {
    setIndex(0)
    setPicked(null)
    setResults([])
    onRestart?.()
  }

  if (done) {
    const score = results.filter(Boolean).length
    const missed = items.filter((_, i) => !results[i])
    return <QuizResult score={score} total={items.length} missed={missed} showCase={showCase} onRestart={restart} />
  }

  return (
    <div className="rounded-xl border bg-card p-5 shadow-soft sm:p-6">
      <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>
          Question {index + 1} of {items.length}
        </span>
        <span className="tabular-nums">{results.filter(Boolean).length} correct</span>
      </div>
      <div className="mt-2 flex gap-1" aria-hidden="true">
        {items.map((_, i) => (
          <span
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-colors duration-300',
              i < results.length ? (results[i] ? 'bg-success' : 'bg-amber') : i === index ? 'bg-primary/40' : 'bg-muted',
            )}
          />
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={reduce ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="mt-5"
        >
          {showCase && <p className="text-xs font-semibold tracking-wide text-amber-ink uppercase">{item.caseTitle}</p>}
          <h3 className="mt-1 text-lg leading-snug font-bold">{item.question}</h3>
          <div className="mt-4 grid gap-2" role="group" aria-label="Answers">
            {item.options.map((option, i) => {
              const isAnswer = i === item.answer
              const isPicked = i === picked
              const state = picked === null ? 'idle' : isAnswer ? 'right' : isPicked ? 'wrong' : 'other'
              return (
                <motion.button
                  key={option}
                  onClick={() => pick(i)}
                  disabled={picked !== null}
                  animate={state === 'wrong' && !reduce ? { x: [0, -8, 8, -5, 5, 0] } : state === 'right' && !reduce ? { scale: [1, 1.02, 1] } : undefined}
                  transition={{ duration: 0.4 }}
                  whileTap={picked === null && !reduce ? { scale: 0.98 } : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-sm transition-colors disabled:cursor-default',
                    state === 'idle' && 'border-border hover:border-primary hover:bg-accent/50',
                    state === 'right' && 'border-success bg-success-soft',
                    state === 'wrong' && 'border-amber bg-amber-soft',
                    state === 'other' && 'border-border opacity-60',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-6 shrink-0 place-items-center rounded-full border text-xs font-semibold',
                      state === 'right' && 'border-success bg-success text-white',
                      state === 'wrong' && 'border-amber bg-amber text-amber-foreground',
                    )}
                  >
                    {state === 'right' ? <Check className="size-3.5" /> : state === 'wrong' ? <X className="size-3.5" /> : String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {state === 'right' && <span className="sr-only">Correct answer</span>}
                  {state === 'wrong' && <span className="sr-only">Your answer, incorrect</span>}
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {picked !== null && (
              <motion.div
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="overflow-hidden"
                aria-live="polite"
              >
                <div className="mt-4 rounded-lg bg-muted p-4 text-sm">
                  <p className="font-semibold">{picked === item.answer ? 'Right.' : 'Not quite.'}</p>
                  <p className="mt-1 text-muted-foreground">{item.explain}</p>
                </div>
                <Button onClick={next} className="mt-4 rounded-full">
                  {index + 1 === items.length ? 'See your score' : 'Next question'} <ArrowRight />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function QuizResult({ score, total, missed, showCase, onRestart }: { score: number; total: number; missed: QuizItem[]; showCase: boolean; onRestart: () => void }) {
  const reduce = useReducedMotion()
  const share = total ? score / total : 0
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const message = share === 1 ? 'Full marks. This one stuck.' : share >= 0.6 ? 'Good. A couple worth another look.' : 'Worth going back to the case.'
  const missedCases = [...new Map(missed.map((m) => [m.caseId, m.caseTitle])).entries()]

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-xl border bg-card p-6 text-center shadow-soft"
    >
      <div className="relative mx-auto size-36">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="10" className="stroke-muted" />
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            className={share >= 0.6 ? 'stroke-success' : 'stroke-amber'}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: reduce ? circumference * (1 - share) : circumference }}
            animate={{ strokeDashoffset: circumference * (1 - share) }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.15 }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-3xl font-extrabold">
            <CountUp value={score} />
            <span className="text-lg text-muted-foreground">/{total}</span>
          </span>
        </div>
      </div>
      <h3 className="mt-4 text-xl font-bold">{message}</h3>

      {showCase && missedCases.length > 0 && (
        <div className="mx-auto mt-5 max-w-sm text-left">
          <p className="text-sm font-semibold">Cases to revisit</p>
          <ul className="mt-2 space-y-2">
            {missedCases.map(([id, title]) => (
              <li key={id}>
                <Link to={`/learn/cases/${id}`} className="flex items-center justify-between rounded-lg border px-3 py-2 text-sm hover:bg-accent">
                  {title} <ArrowRight className="size-4 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Button onClick={onRestart} variant="outline" className="mt-6 rounded-full">
        <RotateCcw /> Try again
      </Button>
    </motion.div>
  )
}
