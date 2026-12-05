import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, Check, GraduationCap, Info, Stethoscope } from 'lucide-react'
import { Logo, PrototypeChip, ThemeToggle } from '@/components/AppShell'
import { Button } from '@/components/ui/button'
import { demoStudent } from '@/data/sample'
import { homeFor, useSwitchRole, type Role } from '@/lib/demo-auth'
import { rise, stagger } from '@/lib/motion'
import { cn } from '@/lib/utils'

const accounts: { role: Role; icon: typeof GraduationCap; title: string; detail: string; sees: string }[] = [
  {
    role: 'student',
    icon: GraduationCap,
    title: 'Student',
    detail: `Year ${demoStudent.yearOfStudy}, Class of ${demoStudent.classOf}`,
    sees: 'The case library, revision quizzes and sharing.',
  },
  {
    role: 'team',
    icon: Stethoscope,
    title: 'Sim team',
    detail: 'Facilitator',
    sees: 'Recording, reviewing, publishing and insights.',
  },
]

// Only same-site addresses are followed after sign-in, so a crafted link cannot bounce someone to another site.
function safeNext(value: string | null, role: Role) {
  const home = homeFor[role]
  return value === home || value?.startsWith(`${home}/`) ? value : home
}

export function SignIn() {
  const [params] = useSearchParams()
  const asParam = params.get('as')
  const [choice, setChoice] = useState<Role>(asParam === 'team' ? 'team' : 'student')
  const switchRole = useSwitchRole()

  function go() {
    switchRole(choice, safeNext(params.get('next'), choice))
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="hero-band hidden flex-col justify-between p-10 text-hero-foreground lg:flex">
        <Link to="/" aria-label="SimWise home">
          <Logo />
        </Link>
        <blockquote className="max-w-md">
          <p className="font-display text-3xl leading-snug font-bold">"Say the name, say the order, hear it back, hear 'done'."</p>
          <footer className="mt-4 text-sm opacity-80">A teaching point from the septic shock debrief, Year 5</footer>
        </blockquote>
        <p className="text-xs opacity-70">Every session in this prototype is invented.</p>
      </aside>

      <main className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center gap-2">
          <Link to="/" className="lg:hidden" aria-label="SimWise home">
            <Logo />
          </Link>
          <PrototypeChip />
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto my-auto w-full max-w-md py-10">
          <motion.h1 variants={rise} className="text-3xl font-extrabold">
            Sign in
          </motion.h1>
          <motion.p variants={rise} className="mt-2 text-muted-foreground">
            Pick a demo account. Each one sees a different side of SimWise.
          </motion.p>

          <motion.div variants={rise} role="radiogroup" aria-label="Demo account" className="mt-8 space-y-3">
            {accounts.map((a) => {
              const selected = choice === a.role
              return (
                <button
                  key={a.role}
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setChoice(a.role)}
                  onDoubleClick={go}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-xl border-2 bg-card p-4 text-left shadow-soft transition-colors',
                    selected ? 'border-primary' : 'border-transparent hover:border-border',
                  )}
                >
                  <span className={cn('grid size-12 shrink-0 place-items-center rounded-full', a.role === 'student' ? 'bg-amber-soft text-amber-ink' : 'bg-accent text-primary')}>
                    <a.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{a.title}</span>
                    <span className="block text-sm text-muted-foreground">{a.detail}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{a.sees}</span>
                  </span>
                  <span className={cn('grid size-6 shrink-0 place-items-center rounded-full border-2', selected ? 'border-primary bg-primary text-primary-foreground' : '')}>
                    {selected && <Check className="size-3.5" aria-hidden="true" />}
                  </span>
                </button>
              )
            })}
          </motion.div>

          <motion.div variants={rise}>
            <Button size="lg" onClick={go} className="mt-6 w-full rounded-full bg-amber text-amber-foreground hover:bg-amber/90">
              Continue <ArrowRight />
            </Button>
          </motion.div>

          <motion.p variants={rise} className="mt-6 flex gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            Demo sign-in, no password. In the real version, students and staff sign in with their own accounts, and the server decides what each
            one may see.
          </motion.p>
        </motion.div>
      </main>
    </div>
  )
}
