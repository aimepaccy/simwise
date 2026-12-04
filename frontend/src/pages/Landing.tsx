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
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 pt-5">
          <Logo />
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

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-24 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-32">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p variants={rise} className="text-sm font-medium tracking-wide uppercase opacity-80">
              Simulation debriefs, kept for learning
            </motion.p>
            <motion.h1 variants={rise} className="mt-3 text-4xl leading-[1.08] font-extrabold sm:text-6xl">
              The case you ran in Year 3 should still <ScrambleText text="teach" className="text-hero-accent" /> you in Year 6.
            </motion.h1>
            <motion.p variants={rise} className="mt-5 max-w-xl text-base opacity-90 sm:text-lg">
              SimWise turns each simulation debrief into a case students can revisit, search and revise from, while the sim team stays in
              control of what is shared and with whom.
            </motion.p>
            <motion.div variants={rise} className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => enter('student')} className="rounded-full bg-coral text-coral-foreground shadow-lg hover:bg-coral/90">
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

          <HeroVisual />
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="problem-heading">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-coral uppercase">The student problem</p>
            <h2 id="problem-heading" className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
              Simulation teaches a lot in a short time, and much of it fades once the room empties.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <Surface className="h-full p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-coral-soft text-coral">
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
              tone="coral"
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

// A debrief recording on the left turning into a small stack of case cards from different years.
function HeroVisual() {
  const reduce = useReducedMotion()
  const bars = [10, 22, 14, 30, 18, 26, 12, 24, 16, 28, 11, 20, 15, 25, 13]
  const cards = [
    { title: 'Breaking bad news', meta: 'Year 3 · 2024', rotate: -7, x: -18, y: 26 },
    { title: 'Diabetic ketoacidosis', meta: 'Year 4 · 2025', rotate: 4, x: 22, y: 12 },
    { title: 'Cardiac arrest, VF', meta: 'Year 5 · 2025', rotate: -1, x: 0, y: 0 },
  ]

  return (
    <div className="relative mx-auto h-80 w-full max-w-md sm:h-96" aria-hidden="true">
      <motion.div
        initial={reduce ? false : { opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 120, damping: 20 }}
        className="absolute top-0 left-0 w-56 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
      >
        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="size-2 rounded-full bg-coral motion-safe:animate-pulse" /> Debrief recording
        </div>
        <div className="mt-3 flex h-10 items-center gap-1">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="w-1.5 rounded-full bg-white/80"
              style={{ height: h }}
              animate={reduce ? undefined : { scaleY: [1, 0.35, 1] }}
              transition={{ duration: 1.1 + (i % 4) * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.05 }}
            />
          ))}
        </div>
      </motion.div>

      <div className="absolute right-0 bottom-0 h-56 w-64 sm:w-72">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={reduce ? false : { opacity: 0, y: 60, rotate: 0 }}
            animate={reduce ? { rotate: c.rotate, x: c.x, y: c.y } : { opacity: 1, y: [c.y, c.y - 6, c.y], x: c.x, rotate: c.rotate }}
            transition={{
              opacity: { delay: 0.6 + i * 0.15, duration: 0.4 },
              rotate: { delay: 0.6 + i * 0.15, type: 'spring', stiffness: 120, damping: 14 },
              x: { delay: 0.6 + i * 0.15, type: 'spring', stiffness: 120, damping: 14 },
              y: { delay: 1.2 + i * 0.3, duration: 4 + i, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute inset-x-0 bottom-0 rounded-2xl border bg-card p-5 text-card-foreground shadow-2xl"
          >
            <span className="text-xs font-medium text-coral">{c.meta}</span>
            <p className="mt-1 font-display text-lg font-bold">{c.title}</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-11/12 rounded-full bg-muted" />
              <div className="h-2 w-4/5 rounded-full bg-muted" />
              <div className="h-2 w-3/5 rounded-full bg-accent" />
            </div>
            <div className="mt-4 flex gap-1.5">
              <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">3 teaching points</span>
              <span className="rounded-full bg-coral-soft px-2 py-0.5 text-[11px] font-medium">Quiz</span>
            </div>
          </motion.div>
        ))}
      </div>

      <svg className="absolute top-20 left-40 h-40 w-32 text-white/50" viewBox="0 0 120 160" fill="none">
        <motion.path
          d="M4 4 C 70 10, 100 60, 92 150"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="5 7"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: 'easeInOut' }}
        />
      </svg>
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
        className="absolute top-6 right-[12%] left-[12%] hidden h-0.5 origin-left bg-gradient-to-r from-primary to-coral lg:block"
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
  tone: 'coral' | 'primary'
}) {
  const badge = tone === 'coral' ? 'bg-coral-soft text-coral' : 'bg-accent text-primary'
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
