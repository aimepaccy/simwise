import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  EyeOff,
  FileAudio,
  GraduationCap,
  History,
  Library,
  LockKeyhole,
  Mic,
  Repeat2,
  Share2,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react'
import { Logo, PrototypeChip, ThemeToggle } from '@/components/AppShell'
import { WrittenName } from '@/components/fx/WrittenName'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/fx/Reveal'
import { ScrambleText } from '@/components/fx/ScrambleText'
import { Surface } from '@/components/fx/Surface'
import { homeFor, useDemoAuth, useSwitchRole, type Role } from '@/lib/demo-auth'
import { rise, stagger } from '@/lib/motion'

const problems = [
  {
    icon: Mic,
    title: 'The best teaching is spoken once',
    text: 'In a sim session, the debrief is where the learning happens. Then the room empties and it is gone.',
  },
  {
    icon: History,
    title: 'Revision starts from zero',
    text: 'By final year, students revise from generic notes, not from the cases they actually ran and the mistakes they actually made.',
  },
  {
    icon: Repeat2,
    title: 'Every cohort relearns the same lessons',
    text: 'What one class worked out in a debrief stays with that class. The next one has to discover it again.',
  },
]

const steps = [
  { icon: FileAudio, title: 'Record the debrief', text: 'The sim team records it and adds the slides and sim cards.' },
  { icon: Sparkles, title: 'SimWise drafts', text: 'Names out, then a team-level draft, every point tied to a quote.' },
  { icon: UserCheck, title: 'A facilitator decides', text: 'Edits the draft, then chooses who may see the case.' },
  { icon: Library, title: 'Students keep it', text: 'The case joins a library they can search and revise from for years.' },
]

const safety = [
  { icon: EyeOff, text: 'Names are swapped for "Team member A, B" before the AI reads anything, and never stored.' },
  { icon: Users, text: 'Teaching speaks about the team, never about one student.' },
  { icon: UserCheck, text: 'Nothing reaches students until a facilitator has checked it and pressed Publish.' },
  { icon: LockKeyhole, text: 'The facilitator chooses, per case, how far it travels: own cohort, whole school, or beyond.' },
  { icon: ShieldCheck, text: 'Audio and files are deleted after reading. Only text is kept.' },
  { icon: Stethoscope, text: 'Scenarios are fictional. No patient data, ever.' },
]

export function Landing() {
  const { role } = useDemoAuth()
  const switchRole = useSwitchRole()
  const enter = (as: Role) => switchRole(as, homeFor[as])

  return (
    <div className="min-h-dvh">
      <header className="hero-band relative overflow-hidden text-hero-foreground">
        <div className="relative z-10 mx-auto flex max-w-6xl items-center gap-3 px-4 pt-5">
          {/* Only the mark here: the name itself is the headline below. */}
          <img src="/favicon.svg" alt="SimWise" className="size-8" />
          <PrototypeChip className="border-white/40 text-hero-foreground/80" />
          <div className="ml-auto flex items-center gap-1 [&_button]:text-hero-foreground [&_button:hover]:bg-white/10">
            <ThemeToggle />
            {role ? (
              <Button asChild variant="ghost" className="text-hero-foreground hover:bg-white/10 hover:text-hero-foreground">
                <Link to={homeFor[role]}>
                  Continue <ArrowRight />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="ghost" className="text-hero-foreground hover:bg-white/10 hover:text-hero-foreground">
                <Link to="/signin">Sign in</Link>
              </Button>
            )}
          </div>
        </div>

        <HeroSides />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pt-12 pb-24 text-center sm:pt-16 lg:pb-28">
          <WrittenName />
          <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col items-center">
            <motion.p variants={rise} className="mt-6 max-w-2xl text-xl leading-snug font-semibold sm:text-2xl">
              Every sim debrief becomes a case your students can search, revise and share.
            </motion.p>
            <motion.p variants={rise} className="mt-3 max-w-xl text-base opacity-85">
              The sim team records and checks it, and decides how far each case travels.
            </motion.p>
            <motion.div variants={rise} className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={() => enter('student')} className="rounded-full bg-amber text-amber-foreground shadow-lg hover:bg-amber/90">
                <GraduationCap /> Explore as a student
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => enter('team')}
                className="rounded-full border-white/40 bg-white/10 text-hero-foreground hover:bg-white/20 hover:text-hero-foreground dark:border-white/30 dark:bg-white/10"
              >
                <Stethoscope /> I'm on the sim team
              </Button>
            </motion.div>
            <motion.p variants={rise} className="mt-4 text-xs opacity-75">
              Demo sign-in, no password. Every session here is invented.
            </motion.p>
          </motion.div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="problem-heading">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-amber-ink uppercase">The student problem</p>
            <h2 id="problem-heading" className="mt-2 max-w-3xl text-3xl leading-tight font-extrabold sm:text-5xl">
              The case you ran in Year 3 should still <ScrambleText text="teach" className="text-amber-ink" /> you in Year 6.
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
              Simulation teaches a lot in a short time, and much of it fades once the room empties.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <Surface className="h-full p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-amber-soft text-amber-ink">
                    <p.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </Surface>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-y bg-card/50 py-20" aria-labelledby="how-heading">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <p className="text-sm font-semibold tracking-wide text-primary uppercase">How it works</p>
              <h2 id="how-heading" className="mt-2 text-3xl font-extrabold sm:text-4xl">
                From one debrief to a case that lasts
              </h2>
            </Reveal>
            <Steps />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="sides-heading">
          <Reveal>
            <h2 id="sides-heading" className="text-3xl font-extrabold sm:text-4xl">
              Two sides, one session
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <SideCard
              icon={GraduationCap}
              who="Students"
              title="A library of every case you are allowed to see"
              points={[
                { icon: Library, text: 'Search past cases by topic, specialty, skill and year' },
                { icon: Brain, text: 'Revise with quick questions built from the teaching points' },
                { icon: Share2, text: 'Share a case with students elsewhere, when the sim team allows it' },
              ]}
              action="Explore as a student"
              onClick={() => enter('student')}
              tone="amber"
            />
            <SideCard
              icon={Stethoscope}
              who="Sim team"
              title="Less writing up, more control, and patterns across years"
              points={[
                { icon: Mic, text: 'Record the debrief and add the material, in one form' },
                { icon: BookOpenCheck, text: 'Check and edit the draft, then decide who sees it' },
                { icon: Sparkles, text: 'See which lessons keep coming back across cohorts' },
              ]}
              action="Enter as the sim team"
              onClick={() => enter('team')}
              tone="primary"
            />
          </div>
        </section>

        <section className="border-t bg-card/50 py-20" aria-labelledby="safety-heading">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal>
              <p className="text-sm font-semibold tracking-wide text-success uppercase">Designed for psychological safety</p>
              <h2 id="safety-heading" className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
                A debrief is a safe space. SimWise keeps it that way.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {safety.map((s, i) => (
                <li key={s.text}>
                  <Reveal delay={(i % 3) * 0.06} className="flex h-full gap-3 rounded-xl border bg-card p-5 shadow-soft">
                    <s.icon className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                    <span className="text-sm leading-relaxed">{s.text}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-10 text-sm text-muted-foreground">
        <Logo className="text-foreground" />
        <span>A prototype. All sessions are invented; no real students or patients.</span>
      </footer>
    </div>
  )
}

// Two cards drifting at the sides of the hero on wide screens: a case from an earlier year on one side, a quiz
// question on the other. Decoration only; hidden from screen readers and from narrow screens.
function HeroSides() {
  const reduce = useReducedMotion()
  const float = (delay: number, distance: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 40 },
          animate: { opacity: 1, y: [0, -distance, 0] },
          transition: {
            opacity: { delay, duration: 0.6 },
            y: { delay, duration: 6, repeat: Infinity, ease: 'easeInOut' as const },
          },
        }
  const stack = [
    { title: 'Breaking bad news', meta: 'Year 3 · 2024', rotate: -8, x: -14, y: 18 },
    { title: 'Diabetic ketoacidosis', meta: 'Year 4 · 2025', rotate: 5, x: 16, y: 8 },
    { title: 'Cardiac arrest, VF', meta: 'Year 5 · 2025', rotate: -2, x: 0, y: 0 },
  ]

  return (
    <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
      <motion.div {...float(2.9, 10)} className="absolute top-40 left-[max(1.5rem,calc(50%-37rem))] w-60 -rotate-6">
        <div className="relative h-44">
          {stack.map((c) => (
            <div
              key={c.title}
              className="absolute inset-x-0 bottom-0 rounded-2xl border bg-card p-4 text-left text-card-foreground shadow-2xl"
              style={{ transform: `translate(${c.x}px, ${c.y}px) rotate(${c.rotate}deg)` }}
            >
              <span className="text-xs font-medium text-amber-ink">{c.meta}</span>
              <p className="mt-0.5 font-display font-bold">{c.title}</p>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-11/12 rounded-full bg-muted" />
                <div className="h-1.5 w-3/5 rounded-full bg-accent" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div {...float(3.2, 14)} className="absolute top-52 right-[max(1.5rem,calc(50%-37rem))] w-56 rotate-6">
        <div className="rounded-2xl border bg-card p-4 text-left text-card-foreground shadow-2xl">
          <span className="text-xs font-semibold tracking-wide text-amber-ink uppercase">Test yourself</span>
          <p className="mt-1 text-sm font-semibold">Target compression rate?</p>
          <div className="mt-2 space-y-1.5 text-xs">
            <div className="rounded-md border px-2 py-1 text-muted-foreground">80 to 100 per minute</div>
            <div className="flex items-center justify-between rounded-md border-2 border-success bg-success-soft px-2 py-1 font-medium">
              100 to 120 per minute <span className="text-success">✓</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function Steps() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mt-12">
      {/* The line that draws itself across the steps as they scroll into view (wide screens only). */}
      <motion.div
        aria-hidden="true"
        className="absolute top-6 right-[12%] left-[12%] hidden h-0.5 origin-left bg-gradient-to-r from-primary to-amber lg:block"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <Reveal delay={i * 0.12} className="flex flex-col items-start lg:items-center lg:text-center">
              <span className="relative grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft ring-4 ring-background">
                <s.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="mt-4 text-xs font-semibold text-muted-foreground">Step {i + 1}</span>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

function SideCard({
  icon: Icon,
  who,
  title,
  points,
  action,
  onClick,
  tone,
}: {
  icon: typeof GraduationCap
  who: string
  title: string
  points: { icon: typeof GraduationCap; text: string }[]
  action: string
  onClick: () => void
  tone: 'amber' | 'primary'
}) {
  const badge = tone === 'amber' ? 'bg-amber-soft text-amber-ink' : 'bg-accent text-primary'
  return (
    <Reveal>
      <Surface tilt={3} className="h-full p-6 sm:p-8">
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${badge}`}>
          <Icon className="size-4" aria-hidden="true" /> {who}
        </span>
        <h3 className="mt-4 text-2xl font-bold">{title}</h3>
        <ul className="mt-5 space-y-3">
          {points.map((p) => (
            <li key={p.text} className="flex gap-3 text-sm">
              <p.icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {p.text}
            </li>
          ))}
        </ul>
        <Button onClick={onClick} variant="outline" className="mt-6 rounded-full">
          {action} <ArrowRight />
        </Button>
      </Surface>
    </Reveal>
  )
}
