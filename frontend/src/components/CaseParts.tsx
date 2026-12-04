import type { ReactNode } from 'react'
import { ExternalLink, Sparkles, Users } from 'lucide-react'
import type { DebriefSession, Reading } from '@/types'
import { cohortLabel } from '@/data/sample'
import { Reveal } from '@/components/fx/Reveal'
import { ScrambleText } from '@/components/fx/ScrambleText'
import { Surface } from '@/components/fx/Surface'
import { formatDate } from '@/lib/utils'

/** The teal band at the top of a case, for students in the library and for the public share link alike. */
export function CaseHeader({ session, top, actions }: { session: DebriefSession; top?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="hero-band text-hero-foreground">
      {top}
      <div className="mx-auto max-w-4xl px-4 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <p className="text-sm font-medium tracking-wide uppercase opacity-80">
          {session.specialty} · {formatDate(session.date)} · {cohortLabel(session)}
        </p>
        <h1 className="mt-2 text-3xl leading-tight font-extrabold sm:text-5xl">
          <ScrambleText text={session.title} stepMs={28} />
        </h1>
        <p className="mt-4 max-w-2xl text-base opacity-90 sm:text-lg">{session.scenario}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
            <Users className="size-3.5" aria-hidden="true" /> Team-level teaching, no names
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
            <Sparkles className="size-3.5" aria-hidden="true" /> AI-assisted, checked by the facilitator
          </span>
          {actions && <div className="flex flex-wrap gap-2 sm:ml-auto">{actions}</div>}
        </div>
      </div>
    </header>
  )
}

export function ReadingList({ reading }: { reading: Reading[] }) {
  return (
    <Reveal className="mt-10">
      <h2 className="text-xl font-bold">Further reading</h2>
      <p className="mt-1 text-sm text-muted-foreground">Found through search on these sites. SimWise never writes links itself.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {reading.map((r) => (
          <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="block rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
            <Surface className="h-full p-4">
              <span className="text-xs font-medium text-coral">{r.site}</span>
              <p className="mt-1 font-medium">{r.title}</p>
              <ExternalLink className="mt-3 size-4 text-muted-foreground" aria-hidden="true" />
            </Surface>
          </a>
        ))}
      </div>
    </Reveal>
  )
}
