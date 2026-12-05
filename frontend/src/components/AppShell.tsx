import { Suspense } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { LogOut, Moon, Plus, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/use-theme'
import { useSwitchRole, type Role } from '@/lib/demo-auth'
import { Button } from '@/components/ui/button'
import { PageLoader } from '@/components/PageLoader'
import { RoleSwitch } from '@/components/RoleSwitch'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display text-lg font-bold', className)}>
      <img src="/favicon.svg" alt="" className="size-7" />
      SimWise
    </span>
  )
}

export function ThemeToggle() {
  const { theme, chooseTheme } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <Button variant="ghost" size="icon" onClick={() => chooseTheme(next)} aria-label={`Switch to ${next} theme`}>
      {theme === 'dark' ? <Sun /> : <Moon />}
    </Button>
  )
}

/** Says plainly that everything here is invented, wherever the prototype is opened. */
export function PrototypeChip({ className }: { className?: string }) {
  return (
    <span
      className={cn('rounded-full border border-dashed px-2 py-0.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase', className)}
      title="A prototype with invented sessions. No real students or patients."
    >
      Prototype
    </span>
  )
}

const shells: Record<Role, { home: string; label: string; nav: { to: string; label: string; end?: boolean }[] }> = {
  team: {
    home: '/team',
    label: 'Sim team',
    nav: [
      { to: '/team', label: 'Dashboard', end: true },
      { to: '/team/new', label: 'New debrief' },
      { to: '/team/insights', label: 'Insights' },
    ],
  },
  student: {
    home: '/learn',
    label: 'Students',
    nav: [
      { to: '/learn', label: 'Case library', end: true },
      { to: '/learn/revise', label: 'Revise' },
    ],
  },
}

// One layout for both sides: a top bar with that side's places, the page below it, and the role switch.
export function AppShell({ role }: { role: Role }) {
  const shell = shells[role]
  const switchRole = useSwitchRole()
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn('rounded-full px-3 py-1.5 text-sm font-medium transition-colors', isActive ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground')

  return (
    <div className="min-h-dvh pb-20">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to={shell.home} aria-label={`SimWise, ${shell.label} home`}>
            <Logo />
          </Link>
          <PrototypeChip className="hidden md:inline" />
          <nav className="ml-2 hidden items-center gap-1 sm:flex">
            {shell.nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            {role === 'team' && (
              <Button asChild className="rounded-full bg-amber text-amber-foreground hover:bg-amber/90 sm:hidden" size="icon" aria-label="New debrief">
                <Link to="/team/new">
                  <Plus />
                </Link>
              </Button>
            )}
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Sign out of the demo"
              title="Sign out of the demo"
              onClick={() => switchRole(null, '/')}
            >
              <LogOut />
            </Button>
          </div>
        </div>
        {/* Phones: the places sit in a scrollable row under the bar. */}
        <nav className="flex gap-1 overflow-x-auto px-4 pb-2 sm:hidden">
          {shell.nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        {/* Each page fades up on arrival. Keyed by address, so a new page replays it. */}
        <motion.div key={pathname} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }}>
          {/* Its own Suspense, so the top bar stays put while the next page loads. */}
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </motion.div>
      </main>
      <RoleSwitch />
    </div>
  )
}
