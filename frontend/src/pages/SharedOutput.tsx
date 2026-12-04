import { Link, useParams } from 'react-router'
import { findByToken } from '@/data/sample'
import { TeachingView } from '@/components/TeachingView'
import { CaseHeader, ReadingList } from '@/components/CaseParts'
import { Logo, PrototypeChip, ThemeToggle } from '@/components/AppShell'
import { ScrollProgress } from '@/components/fx/Reveal'

// The page a student elsewhere opens from a shared link. No sign-in, read only, and only for cases the
// facilitator marked "Shareable outside". Switching that off makes the link stop working.
export function SharedOutput() {
  const { token = '' } = useParams()
  const session = findByToken(token)

  if (!session?.output) {
    return (
      <div className="grid min-h-dvh place-items-center px-4 text-center">
        <div>
          <Logo className="justify-center" />
          <h1 className="mt-6 text-2xl font-bold">This link is not active</h1>
          <p className="mt-2 text-muted-foreground">The sim team may have switched it off. Ask whoever sent it for a new one.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh">
      <ScrollProgress />
      <CaseHeader
        session={session}
        top={
          <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 pt-5">
            <Link to="/" aria-label="About SimWise">
              <Logo />
            </Link>
            <PrototypeChip className="border-white/40 text-hero-foreground/80" />
            <div className="ml-auto [&_button]:text-hero-foreground [&_button:hover]:bg-white/10">
              <ThemeToggle />
            </div>
          </div>
        }
      />
      <main className="mx-auto -mt-8 max-w-4xl px-4 pb-24">
        <TeachingView output={session.output} />
        <ReadingList reading={session.output.reading} />
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Shared from a simulation lab's case library with the sim team's permission.{' '}
          <Link to="/" className="font-medium text-primary hover:underline">
            What is SimWise?
          </Link>
        </p>
      </main>
    </div>
  )
}
