import { useCallback, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { getSetting, setSetting } from '../db'
import Landing from '../pages/Landing'
import Onboarding from '../pages/Onboarding'

// Desktop sidebar, grouped like a contents page.
const NAV_GROUPS = [
  {
    label: 'Revise',
    items: [
      { to: '/', label: 'Home', icon: HomeIcon },
      { to: '/practice', label: 'Practice', icon: TargetIcon },
      { to: '/cheatsheets', label: 'Notes', icon: NotesIcon },
      { to: '/mocks', label: 'Mock exams', icon: ExamIcon },
      { to: '/command-terms', label: 'Command terms', icon: BookIcon },
    ],
  },
  {
    label: 'Coursework',
    items: [
      { to: '/personal-project', label: 'Personal Project', icon: FolderIcon },
      { to: '/soi-builder', label: 'SOI builder', icon: WandIcon },
      { to: '/criterion-check', label: 'Criterion check', icon: CheckIcon },
      { to: '/atl-tracker', label: 'ATL skills', icon: SparkIcon },
    ],
  },
]

// Curated set for the mobile bottom bar; everything else lives under "More".
// Mock Exams gets its own tab despite being iPad/Mac-only content, because the
// sidebar's lg breakpoint (1024pt) is wider than the smallest screen that can
// actually run mocks (744pt) - on an iPad in that gap (e.g. iPad A16 at 820pt),
// burying an already-available feature under "More" would be misleading.
const MOBILE_NAV = [
  { to: '/', short: 'Home', icon: HomeIcon },
  { to: '/practice', short: 'Quiz', icon: TargetIcon },
  { to: '/mocks', short: 'Mocks', icon: ExamIcon },
  { to: '/cheatsheets', short: 'Notes', icon: NotesIcon },
  { to: '/command-terms', short: 'Terms', icon: BookIcon },
  { to: '/more', short: 'More', icon: MenuIcon },
]

// Routes reached from the "More" menu - keep "More" highlighted while on them.
const MORE_PATHS = [
  '/more',
  '/soi-builder',
  '/personal-project',
  '/atl-tracker',
  '/criterion-check',
  '/settings',
]

export default function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const moreActive = MORE_PATHS.includes(pathname)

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
  }, [pathname])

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
    <div className="min-h-screen lg:flex">
      {/* Sidebar. Only shown from lg upwards: on narrower iPads a permanent
          240px column leaves too little room for exam content, so those sizes
          use the bottom tab bar and get the full width instead. */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-slate-200 bg-slate-50 lg:flex">
        <div className="px-6 pb-6 pt-7">
          <NavLink to="/" className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
            MYP <span className="hl">56</span>
          </NavLink>
          <NavLink to="/about" className="mt-1.5 block text-xs leading-snug text-slate-500 hover:text-slate-900">
            Made by a student who got 56/56.
          </NavLink>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto px-3">
          {NAV_GROUPS.map((g) => (
            <div key={g.label}>
              <p className="mb-1 px-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">{g.label}</p>
              {g.items.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 border-l-2 px-3 py-1.5 text-[15px] transition-colors ${
                      isActive
                        ? 'border-indigo-600 font-medium text-indigo-700'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 opacity-70" />
                  {label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="border-t border-slate-200 px-3 py-3">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-1.5 text-sm ${isActive ? 'font-medium text-indigo-700' : 'text-slate-500 hover:text-slate-900'}`
            }
          >
            <GearIcon className="h-4 w-4 opacity-70" />
            Settings
          </NavLink>
        </div>
      </aside>

      {/* Main content. min-w-0 is essential: without it this flex item refuses
          to shrink below its content's intrinsic width, so on narrower iPads
          the page overflows horizontally and the right edge gets cut off. */}
      <main className="min-w-0 flex-1 pb-24 lg:pb-8">
        <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-[max(1.5rem,env(safe-area-inset-top))] lg:max-w-4xl lg:px-8 lg:py-6">
          <div key={pathname} className="fade">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-slate-50/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-6">
          {MOBILE_NAV.map(({ to, short, icon: Icon }) => {
            const active =
              to === '/more' ? moreActive : pathname === to
            return (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={`flex flex-col items-center gap-0.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-[10px] font-medium ${
                  active ? 'text-indigo-700' : 'text-slate-400'
                }`}
              >
                <Icon className="h-5.5 w-5.5" />
                {short}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

function HomeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  )
}
function TargetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
    </svg>
  )
}
function BookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    </svg>
  )
}
function WandIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m5 19 10-10" />
      <path d="M15 5.5 16.5 4M18 9l1.5-1.5M12.5 4.5 13 3M19 13l1.5.5" />
    </svg>
  )
}
function FolderIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    </svg>
  )
}
function SparkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  )
}
function CheckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </svg>
  )
}
function GearIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.5-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.5 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.5 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.5-2-1.5c.1-.4.1-.8.1-1.2z" />
    </svg>
  )
}
function NotesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5" />
      <path d="M8.5 13h7M8.5 17h7" />
    </svg>
  )
}
function ExamIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 4h11l3 3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
      <path d="M8 11h8M8 15h5" />
      <circle cx="17" cy="16.5" r="3.2" />
      <path d="m15.7 16.5 1 1 1.8-2" />
    </svg>
  )
}
function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
