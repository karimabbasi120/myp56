import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Landing from './pages/Landing'
import CommandTerms from './pages/CommandTerms'
import SOIBuilder from './pages/SOIBuilder'
import PersonalProject from './pages/PersonalProject'
import ATLTracker from './pages/ATLTracker'
import CriterionCheck from './pages/CriterionCheck'
import Practice from './pages/Practice'
import Subject from './pages/Subject'
import Mocks from './pages/Mocks'
import Onboarding from './pages/Onboarding'
import Settings from './pages/Settings'
import { initAnalytics } from './analytics'

// Hash-based routing works everywhere: static hosting, subpaths, and inside
// the Capacitor native shell where the app loads from a local file scheme.
const router = createHashRouter([
  { path: '/about', element: <Landing /> },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/practice', element: <Practice /> },
      { path: '/mocks', element: <Mocks key="list" /> },
      { path: '/subject/:id', element: <Subject /> },
      { path: '/subject/:id/notes/:topic', element: <Subject /> },
      { path: '/subject/:id/quiz', element: <Practice /> },
      { path: '/subject/:id/mock', element: <Mocks key="paper" /> },
      { path: '/cheatsheets', element: <Subject /> },
      { path: '/onboarding', element: <Onboarding /> },
      { path: '/command-terms', element: <CommandTerms /> },
      { path: '/soi-builder', element: <SOIBuilder /> },
      { path: '/personal-project', element: <PersonalProject /> },
      { path: '/atl-tracker', element: <ATLTracker /> },
      { path: '/criterion-check', element: <CriterionCheck /> },
      { path: '/settings', element: <Settings /> },
    ],
  },
])

initAnalytics(router)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
