import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'

const WRITE_S = 2.3
// Fixed bar heights (not random), so the waveform looks the same on every visit and in screenshots.
const BARS = [14, 26, 18, 34, 22, 40, 16, 30, 24, 44, 20, 36, 12, 28, 38, 18, 32, 22, 42, 16, 26, 34, 14, 30, 20, 38, 24, 18, 32, 12]

/**
 * The name as a small story of what SimWise does: a debrief is "recording" (the pill and the waveform), a pen
 * writes the name stroke by stroke, then the recording is "saved as a case" and the waveform settles into an
 * underline. With reduced motion, the finished state shows at once.
 */
export function WrittenName() {
  const reduce = useReducedMotion()
  const [saved, setSaved] = useState(Boolean(reduce))
  const textRef = useRef<SVGTextElement>(null)
  // Where the letters start and end, measured once the display font has loaded, so the pen tracks the real word.
  const [span, setSpan] = useState({ x0: 120, x1: 600 })

  useLayoutEffect(() => {
    let cancelled = false
    document.fonts.ready.then(() => {
      const box = textRef.current?.getBBox()
      if (!cancelled && box && box.width > 0) setSpan({ x0: box.x, x1: box.x + box.width })
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (reduce) {
      setSaved(true)
      return
    }
    const t = setTimeout(() => setSaved(true), (WRITE_S + 0.4) * 1000)
    return () => clearTimeout(t)
  }, [reduce])

  const xs = Array.from({ length: 9 }, (_, i) => span.x0 + ((span.x1 - span.x0) * i) / 8)

  return (
    <div className="flex w-full flex-col items-center">
      <div className="h-8">
        <AnimatePresence mode="wait" initial={false}>
          {saved ? (
            <motion.span
              key="saved"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-medium tracking-wide uppercase"
            >
              <Check className="size-3.5 text-hero-accent" aria-hidden="true" /> Debrief saved as a case
            </motion.span>
          ) : (
            <motion.span
              key="rec"
              exit={{ opacity: 0, y: -6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-medium tracking-wide uppercase"
            >
              <span className="relative grid size-2.5 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-red-400" />
                <span className="relative size-2.5 rounded-full bg-red-500" />
              </span>
              Recording the debrief
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <h1 className="mt-3 w-full max-w-3xl">
        <span className="sr-only">SimWise</span>
        <svg viewBox="0 0 720 170" className="w-full overflow-visible" aria-hidden="true">
          <motion.text
            ref={textRef}
            x="360"
            y="128"
            textAnchor="middle"
            fontSize="150"
            fontWeight="800"
            letterSpacing="-4"
            style={{ fontFamily: 'var(--font-display)' }}
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="900"
            initial={reduce ? false : { strokeDashoffset: 900, fillOpacity: 0 }}
            animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
            transition={{
              strokeDashoffset: { duration: WRITE_S, ease: 'easeInOut' },
              fillOpacity: { delay: WRITE_S - 0.5, duration: 0.8 },
            }}
          >
            SimWise
          </motion.text>
          {!reduce && (
            // The pen nib: a warm point of light that travels along the word as it is written, then fades.
            <motion.circle
              r="7"
              fill="var(--hero-accent)"
              style={{ filter: 'drop-shadow(0 0 10px var(--hero-accent))' }}
              initial={{ cx: xs[0], cy: 120, opacity: 0 }}
              animate={{ cx: xs, cy: [120, 40, 110, 55, 125, 45, 100, 60, 118], opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0] }}
              transition={{ duration: WRITE_S, ease: 'easeInOut' }}
            />
          )}
        </svg>
      </h1>

      {/* The recording's waveform. Once the case is saved, the bars sink away and an amber underline draws itself. */}
      <div className="relative mt-1 flex h-12 w-full max-w-md items-center justify-center gap-1.25" aria-hidden="true">
        {BARS.map((h, i) => (
          <motion.span
            key={i}
            className="w-1.5 rounded-full bg-hero-foreground/75"
            initial={false}
            animate={saved ? { height: 4, opacity: 0 } : { height: [h * 0.45, h, h * 0.55, h * 0.9, h * 0.45] }}
            transition={
              saved
                ? { duration: 0.35, delay: Math.abs(i - BARS.length / 2) * 0.012 }
                : { duration: 0.9 + (i % 5) * 0.17, delay: (i % 7) * 0.09, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ height: reduce ? 4 : h * 0.45 }}
          />
        ))}
        <motion.span
          className="absolute inset-x-6 top-1/2 h-1 -translate-y-1/2 rounded-full bg-hero-accent"
          initial={false}
          animate={{ scaleX: saved ? 1 : 0, opacity: saved ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20, delay: reduce ? 0 : 0.15 }}
        />
      </div>
    </div>
  )
}
