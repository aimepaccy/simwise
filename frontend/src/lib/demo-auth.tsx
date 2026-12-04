import { createContext, startTransition, useContext, useState, type ReactNode } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'

// A pretend sign-in for the prototype. It answers "who are you?" (authentication) with a button instead of a
// password, and "what may you open?" (authorization) by role. Real accounts replace the first half later; the
// second half has to move to the server then, because a check that runs in the browser can be switched off there.

export type Role = 'student' | 'team'

const STORAGE_KEY = 'simwise-demo-role'

type DemoAuth = {
  role: Role | null
  signIn: (role: Role) => void
  signOut: () => void
}

const Ctx = createContext<DemoAuth | null>(null)

function readSaved(): Role | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'student' || value === 'team' ? value : null
  } catch {
    return null
  }
}

export function DemoAuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(readSaved)

  function save(next: Role | null) {
    try {
      if (next) localStorage.setItem(STORAGE_KEY, next)
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage can be blocked; the role still holds for this visit.
    }
    setRole(next)
  }

  return <Ctx.Provider value={{ role, signIn: save, signOut: () => save(null) }}>{children}</Ctx.Provider>
}

export function useDemoAuth() {
  const value = useContext(Ctx)
  if (!value) throw new Error('useDemoAuth must be used inside DemoAuthProvider')
  return value
}

/**
 * Change role (or sign out with null) and go somewhere, as one update. React Router runs navigation as a
 * low-priority transition; if the role changed first, the old page's guard would see the new role for one render
 * and bounce to sign-in. Putting both in the same transition makes them land together.
 */
export function useSwitchRole() {
  const { signIn, signOut } = useDemoAuth()
  const navigate = useNavigate()
  return (role: Role | null, to: string) =>
    startTransition(() => {
      if (role) signIn(role)
      else signOut()
      navigate(to)
    })
}

export const homeFor: Record<Role, string> = { student: '/learn', team: '/team' }

/** Sends anyone without the right role to sign in, remembering where they were going. */
export function RequireRole({ role, children }: { role: Role; children: ReactNode }) {
  const { role: current } = useDemoAuth()
  const location = useLocation()
  if (current !== role) {
    const next = encodeURIComponent(location.pathname + location.search)
    return <Navigate to={`/signin?as=${role}&next=${next}`} replace />
  }
  return children
}
