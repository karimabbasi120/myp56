import { Link } from 'react-router-dom'
import { PageHeader } from '../components/ui'

const ITEMS = [
  {
    to: '/onboarding',
    title: 'My subjects',
    desc: 'Change which MYP subjects and maths level you study.',
  },
  {
    to: '/soi-builder',
    title: 'SOI builder',
    desc: 'Build a Statement of Inquiry step by step, with examples.',
  },
  {
    to: '/personal-project',
    title: 'Personal Project',
    desc: 'Process journal, milestones and one-tap PDF export.',
  },
  {
    to: '/atl-tracker',
    title: 'ATL skills',
    desc: 'Log evidence of your ATL skills in seconds.',
  },
  {
    to: '/criterion-check',
    title: 'Criterion check',
    desc: 'What separates a 5 to 6 from a 7 to 8.',
  },
  {
    to: '/settings',
    title: 'Settings',
    desc: 'Your name, current year, and data.',
  },
  {
    to: '/about',
    title: 'About MYP 56',
    desc: 'Who made this and what it covers.',
  },
]

export default function More() {
  return (
    <div>
      <PageHeader title="More" subtitle="Coursework tools and settings." />
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {ITEMS.map((i) => (
          <Link
            key={i.to}
            to={i.to}
            className="group flex items-center justify-between gap-3 py-3.5"
          >
            <div>
              <h2 className="font-medium text-slate-900 group-hover:text-indigo-700">{i.title}</h2>
              <p className="mt-0.5 text-sm text-slate-500">{i.desc}</p>
            </div>
            <span className="text-slate-300">›</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
