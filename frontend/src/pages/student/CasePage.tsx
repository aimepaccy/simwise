import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Brain, Check, LockKeyhole, MessageCircle, Share2 } from 'lucide-react'
import type { DebriefSession } from '@/types'
import { demoStudent, findSession, visibleTo } from '@/data/sample'
import { CaseHeader, ReadingList } from '@/components/CaseParts'
import { Quiz } from '@/components/Quiz'
import { TeachingView } from '@/components/TeachingView'
import { Reveal, ScrollProgress } from '@/components/fx/Reveal'
import { Button } from '@/components/ui/button'

// One case from the student side: the teaching, the reading, and a quiz to test yourself.
export function CasePage() {
  const { id = '' } = useParams()
  const session = findSession(id)
  const allowed = visibleTo(demoStudent).some((s) => s.id === id)

  if (!session?.output || !allowed) {
    // The same answer whether the case does not exist or is not yours to see, so the page gives nothing away.
    return (
      <div className="mx-auto grid min-h-[60dvh] max-w-md place-items-center px-4 text-center">
        <div>
          <LockKeyhole className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-bold">This case is not in your library</h1>
          <p className="mt-2 text-muted-foreground">It may not be published yet, or the sim team has kept it within another cohort.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/learn">Back to the case library</Link>
          </Button>
        </div>
      </div>
    )
  }

  const quiz = (session.quiz ?? []).map((q) => ({ ...q, caseId: session.id, caseTitle: session.title }))

  return (
    <>
      <ScrollProgress className="top-0" />
      <CaseHeader
        session={session}
        top={
          <div className="mx-auto max-w-4xl px-4 pt-5">
            <Link to="/learn" className="inline-flex items-center gap-1 text-sm opacity-85 hover:opacity-100">
              <ArrowLeft className="size-4" /> Case library
            </Link>
          </div>
        }
        actions={
          <>
            {quiz.length > 0 && (
              <Button asChild size="sm" className="rounded-full bg-amber text-amber-foreground hover:bg-amber/90">
                <a href="#quiz">
                  <Brain /> Test yourself
                </a>
              </Button>
            )}
            <ShareButton session={session} />
          </>
        }
      />

      <div className="mx-auto -mt-8 max-w-4xl px-4 pb-16">
        <TeachingView output={session.output} />
        <ReadingList reading={session.output.reading} />

        {quiz.length > 0 && (
          <section id="quiz" className="mt-12 scroll-mt-24" aria-labelledby="quiz-heading">
            <Reveal>
              <h2 id="quiz-heading" className="text-xl font-bold">
                Test yourself
              </h2>
              <p className="mt-1 mb-4 text-sm text-muted-foreground">
                {quiz.length} questions from this case's teaching points. Written with AI, checked by the facilitator.
              </p>
              <Quiz items={quiz} />
            </Reveal>
          </section>
        )}

        <Reveal className="mt-10">
          <div className="flex items-center gap-4 rounded-xl border border-dashed p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber-soft text-amber-ink">
              <MessageCircle className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-bold">Ask about this case</h2>
              <p className="text-sm text-muted-foreground">Questions answered from this session's material only. Coming in a later version.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  )
}

// Shown only when the facilitator chose "Shareable outside". Otherwise a quiet note says why it is not there.
function ShareButton({ session }: { session: DebriefSession }) {
  const [copied, setCopied] = useState(false)

  if (session.visibility !== 'outside' || !session.shareToken) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1" title="The sim team chose who can see this case">
        <LockKeyhole className="size-3.5" aria-hidden="true" />
        {session.visibility === 'cohort' ? 'Kept within your class' : 'Kept within the school'}
      </span>
    )
  }

  const link = `${window.location.origin}/s/${session.shareToken}`

  async function share() {
    // Phones get their own share sheet (WhatsApp, email...); elsewhere the link is copied.
    if (navigator.share) {
      try {
        await navigator.share({ title: session.title, text: `A simulation case: ${session.title}`, url: link })
        return
      } catch {
        // Cancelled, or not allowed: fall back to copying.
      }
    }
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked: open the public page, so the address can be copied from the bar.
      window.open(link, '_blank', 'noopener')
    }
  }

  return (
    <Button size="sm" variant="outline" onClick={share} className="rounded-full border-white/40 bg-white/10 text-hero-foreground hover:bg-white/20 hover:text-hero-foreground dark:bg-white/10">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={copied ? 'done' : 'share'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-1.5">
          {copied ? <Check className="size-4" /> : <Share2 className="size-4" />}
          {copied ? 'Link copied' : 'Share this case'}
        </motion.span>
      </AnimatePresence>
    </Button>
  )
}
