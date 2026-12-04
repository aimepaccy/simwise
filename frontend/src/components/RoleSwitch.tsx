import { motion } from 'motion/react'
import { useLocation } from 'react-router'
import { GraduationCap, Stethoscope } from 'lucide-react'
import { demoStudent, visibleTo } from '@/data/sample'
import { homeFor, useDemoAuth, useSwitchRole, type Role } from '@/lib/demo-auth'
import { cn } from '@/lib/utils'

const roles: { value: Role; label: string; icon: typeof GraduationCap }[] = [
  { value: 'student', label: 'Student', icon: GraduationCap },
  { value: 'team', label: 'Sim team', icon: Stethoscope },
]

// Where the same thing lives on the other side: a student's case page and the sim team's review page are two
// views of one session, so switching keeps you on it when the student is allowed to see it.
function counterpart(path: string, to: Role) {
  const student = path.match(/^\/learn\/cases\/([^/]+)/)
  const team = path.match(/^\/team\/sessions\/([^/]+)/)
  if (to === 'team' && student) return `/team/sessions/${student[1]}`
  if (to === 'student' && team && visibleTo(demoStudent).some((s) => s.id === team[1])) return `/learn/cases/${team[1]}`
  return homeFor[to]
}

/** A floating "view as" switch for the demo, so both sides can be compared without signing out. */
export function RoleSwitch() {
  const { role } = useDemoAuth()
  const switchRole = useSwitchRole()
  const { pathname } = useLocation()

  function choose(next: Role) {
    if (next === role) return
    switchRole(next, counterpart(pathname, next))
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div
        role="radiogroup"
        aria-label="View the prototype as"
        className="pointer-events-auto flex items-center gap-1 rounded-full border bg-card/85 p-1 shadow-soft backdrop-blur-lg"
      >
        <span className="hidden pr-1 pl-3 text-xs font-medium text-muted-foreground sm:inline">View as</span>
        {roles.map((r) => (
          <button
            key={r.value}
            role="radio"
            aria-checked={role === r.value}
            onClick={() => choose(r.value)}
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
              role === r.value ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {role === r.value && (
              <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <r.icon className="relative size-4" aria-hidden="true" />
            <span className="relative">{r.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
