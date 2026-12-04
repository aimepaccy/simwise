import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router'
import './index.css'
import { PageLoader } from '@/components/PageLoader'
import { DemoAuthProvider, RequireRole } from '@/lib/demo-auth'

// Each page is its own download, fetched when first visited, so a student never loads the sim team pages
// (and the reverse).
const page = <K extends string>(load: () => Promise<Record<K, React.ComponentType>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })))

const AppShell = lazy(() => import('@/components/AppShell').then((m) => ({ default: m.AppShell })))
const Landing = page(() => import('@/pages/Landing'), 'Landing')
const SignIn = page(() => import('@/pages/SignIn'), 'SignIn')
const Dashboard = page(() => import('@/pages/Dashboard'), 'Dashboard')
const NewDebrief = page(() => import('@/pages/NewDebrief'), 'NewDebrief')
const SessionReview = page(() => import('@/pages/SessionReview'), 'SessionReview')
const Insights = page(() => import('@/pages/Insights'), 'Insights')
const Library = page(() => import('@/pages/student/Library'), 'Library')
const CasePage = page(() => import('@/pages/student/CasePage'), 'CasePage')
const Revise = page(() => import('@/pages/student/Revise'), 'Revise')
const SharedOutput = page(() => import('@/pages/SharedOutput'), 'SharedOutput')
const NotFound = page(() => import('@/pages/NotFound'), 'NotFound')

// Old addresses from before the student side existed keep working.
function OldSession() {
  const { id = '' } = useParams()
  return <Navigate to={`/team/sessions/${id}`} replace />
}

// Three parts: the public front door (landing, sign-in, shared case links), the sim team side and the student side.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemoAuthProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route index element={<Landing />} />
            <Route path="signin" element={<SignIn />} />
            <Route path="s/:token" element={<SharedOutput />} />

            <Route
              path="team"
              element={
                <RequireRole role="team">
                  <AppShell role="team" />
                </RequireRole>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="new" element={<NewDebrief />} />
              <Route path="sessions/:id" element={<SessionReview />} />
              <Route path="insights" element={<Insights />} />
            </Route>

            <Route
              path="learn"
              element={
                <RequireRole role="student">
                  <AppShell role="student" />
                </RequireRole>
              }
            >
              <Route index element={<Library />} />
              <Route path="cases/:id" element={<CasePage />} />
              <Route path="revise" element={<Revise />} />
            </Route>

            <Route path="new" element={<Navigate to="/team/new" replace />} />
            <Route path="sessions/:id" element={<OldSession />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </DemoAuthProvider>
  </StrictMode>,
)
