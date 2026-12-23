import { useCallback, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { getSetting, setSetting } from '../db'
import SubjectIcon from './SubjectIcon'
import { ALL_SUBJECT_IDS, subjectDisplayName } from '../data/subjects'
import Landing from '../pages/Landing'
import Onboarding from '../pages/Onboarding'

const TOOLS = [
  { to: '/practice', label: 'Mixed practice' },
  { to: '/command-terms', label: 'Command terms' },
  { to: '/personal-project', label: 'Personal Project' },
  { to: '/soi-builder', label: 'SOI builder' },
  { to: '/criterion-check', label: 'Criterion check' },
  { to: '/atl-tracker', label: 'ATL skills' },
]

export default function Layout() {
  const { pathname, state } = useLocation()
  const navigate = useNavigate()
  // The student's own subjects, or all of them if they skipped setup.
  const mine = useLiveQuery(() => getSetting('mySubjects', []), [])
  const subjects = mine?.length ? ALL_SUBJECT_IDS.filter((s) => mine.includes(s)) : ALL_SUBJECT_IDS
  const [menuOpen, setMenuOpen] = useState(false) // phones only

  // First run: "/" shows the landing page, which leads to the subject picker.
  // Any other page shows the picker straight away, since practice, notes and
  // mocks all filter off those choices. Both render in place rather than
  // redirecting, because a navigate() on mount is not reliable inside the
  // native WebView.
  const [needsSetup, setNeedsSetup] = useState(null) // null = still checking

  const checkSetup = useCallback(() => {
    let cancelled = false
    getSetting('onboarded', false)
      .then((done) => {
        if (!cancelled) setNeedsSetup(!done)
      })
      .catch(() => {
        // If settings can't be read, don't trap the student on the picker.
        if (!cancelled) setNeedsSetup(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => checkSetup(), [checkSetup])

  // Every page opens at the top, not at the last page's scroll position.
  // (Braces matter: newer Chrome returns a promise from scrollTo, and React
  // would treat a returned value as the effect's clean-up function.)
  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [pathname, state])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Wait for the check so the app never flashes the wrong screen.
  if (needsSetup === null) return null

  if (needsSetup && pathname === '/') {
    // Skipping the picker leaves no subjects chosen, which means "show all".
    const browse = async () => {
      await setSetting('onboarded', true)
      setNeedsSetup(false)
    }
    return <Landing onBrowse={browse} />
  }

  if (needsSetup) {
    const finish = () => {
      setNeedsSetup(false)
      if (pathname === '/onboarding') navigate('/')
    }
    return (
      <main className="min-h-screen">
        <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-[max(1.5rem,env(safe-area-inset-top))] lg:max-w-4xl lg:px-8 lg:py-6">
          <Onboarding onComplete={finish} hideChrome />
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen sm:flex">
      {/* Phones have no room for a permanent sidebar, so it slides in. */}
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 pb-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] sm:hidden">
        <button
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          className="-ml-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[15px] font-medium text-slate-800"
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <path d="M3 5.5h14M3 10h14M3 14.500h14" />
          </svg>
          Subjects
        </button>
        <NavLink to="/" className="ml-auto font-serif text-lg font-semibold tracking-tight text-slate-900">
          MYP <span className="hl">56</span>
        </NavLink>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-slate-900/40 sm:hidden" onClick={() => setMenuOpen(false)} aria-hidden />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-50 pt-[env(safe-area-inset-top)] sm:sticky sm:top-0 sm:z-auto sm:flex sm:h-screen sm:w-52 lg:w-60 ${
          menuOpen ? 'flex' : 'hidden'
        }`}
      >
        <div className="px-6 pb-6 pt-7">
          <NavLink to="/" className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
            MYP <span className="hl">56</span>
          </NavLink>
          <NavLink to="/about" className="mt-1.5 block text-xs leading-snug text-slate-500 hover:text-slate-900">
            Made by a student who got 56/56.
          </NavLink>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 pb-6">
          <SideLink to="/" end>Home</SideLink>
          <SideGroup title="Subjects">
            {(open) =>
              mine !== undefined &&
              subjects
                // Folded away, only the subject being studied stays visible.
                .filter((id) => open || pathname.split('/')[2] === id)
                .map((id) => (
                  <SideLink key={id} to={`/subject/${id}`}>
                    <span data-subject={id} className="text-indigo-600"><SubjectIcon id={id} /></span>
                    {subjectDisplayName(id)}
                  </SideLink>
                ))
            }
          </SideGroup>
          <SideGroup title="Tools">
            {(open) =>
              TOOLS.filter((i) => open || pathname === i.to).map((i) => (
                <SideLink key={i.to} to={i.to} state={{ fresh: (state?.fresh ?? 0) + 1 }}>{i.label}</SideLink>
              ))
            }
          </SideGroup>
        </nav>
        <div className="border-t border-slate-200 px-3 py-3">
          <SideLink to="/settings">Settings</SideLink>
        </div>
      </aside>

      {/* Main content. min-w-0 is essential: without it this flex item refuses
          to shrink below its content's intrinsic width, so on narrower iPads
          the page overflows horizontally and the right edge gets cut off. */}
      <main data-subject={pathname.match(/^\/subject\/(\w+)/)?.[1]} className="min-w-0 flex-1 pb-8">
        <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-6 sm:px-6 lg:max-w-4xl lg:px-8">
          <div key={`${pathname}:${state?.fresh ?? 0}`} className="fade">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  )
}

// A sidebar heading that folds its links away, remembered between visits.
function SideGroup({ title, children }) {
  const key = `sidebar:${title}`
  const [open, setOpen] = useState(() => localStorage.getItem(key) !== 'closed')
  const toggle = () => {
    localStorage.setItem(key, open ? 'closed' : 'open')
    setOpen(!open)
  }
  return (
    <div className="mt-5">
      <button
        onClick={toggle}
        aria-expanded={open}
        className="mb-1 flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-sm text-slate-500 transition-colors hover:text-slate-900"
      >
        {title}
        <svg
          viewBox="0 0 20 20"
          className={`h-4 w-4 transition-transform ${open ? '' : '-rotate-90'}`}
          fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden
        >
          <path d="m5 7.500 5 5 5-5" />
        </svg>
      </button>
      {children(open)}
    </div>
  )
}

function SideLink({ children, ...props }) {
  return (
    <NavLink
      {...props}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-1.5 text-[15px] transition-colors ${
          isActive
            ? 'bg-slate-200/70 font-medium text-slate-900'
            : 'text-slate-600 hover:text-slate-900'
        }`
      }
    >
      {children}
    </NavLink>
  )
}
