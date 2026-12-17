import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting } from '../db'
import { formatDate, todayISO } from '../components/ui'
import { QUESTIONS } from '../data/quizzes'
import { NOTES } from '../data/notes'
import { COMMAND_TERMS } from '../data/commandTerms'
import { subjectDisplayName } from '../data/subjects'

const questionCount = Math.floor(QUESTIONS.length / 100) * 100
const noteSubjects = Object.keys(NOTES).length

const REVISE = [
  {
    to: '/practice',
    title: 'Practice',
    meta: `${questionCount.toLocaleString()}+ questions`,
    desc: 'Pick a subject and a topic. Every answer comes with an explanation.',
  },
  {
    to: '/cheatsheets',
    title: 'Notes',
    meta: `${noteSubjects} subjects`,
    desc: 'Topic notes with formulas, worked examples and common mistakes.',
  },
  {
    to: '/mocks',
    title: 'Mock exams',
    meta: 'Full papers',
    desc: 'On-screen exam format. Some parts mark themselves; the rest you check against a markscheme.',
  },
  {
    to: '/command-terms',
    title: 'Command terms',
    meta: `${COMMAND_TERMS.length} terms`,
    desc: 'What "evaluate", "justify" and "discuss" are actually asking for.',
  },
]

const COURSEWORK = [
  { to: '/personal-project', title: 'Personal Project', desc: 'Process journal, deadlines and a PDF export.' },
  { to: '/soi-builder', title: 'SOI builder', desc: 'Put together a Statement of Inquiry step by step.' },
  { to: '/criterion-check', title: 'Criterion check', desc: 'What separates a 5 to 6 from a 7 to 8.' },
  { to: '/atl-tracker', title: 'ATL skills', desc: 'Log ATL evidence as it happens.' },
]

function greeting() {
  const h = new Date().getHours()
  if (h < 5) return 'Up late'
  if (h < 12) return 'Morning'
  if (h < 18) return 'Afternoon'
  return 'Evening'
}

export default function Home() {
  const name = useLiveQuery(() => getSetting('name', ''), [])

  const upcoming = useLiveQuery(async () => {
    const all = await db.ppMilestones.orderBy('dueDate').toArray()
    return all.filter((m) => !m.done)
  }, [])
  const attempts = useLiveQuery(() => db.quizAttempts.orderBy('date').reverse().toArray(), [])
  const subjects = useLiveQuery(() => getSetting('mySubjects', []), [])
  const mathsLevel = useLiveQuery(() => getSetting('mathsLevel', null), [])
  const quizCount = attempts?.length ?? 0
  const hasSubjects = subjects?.length > 0

  // Most recent quiz taken on just this subject.
  const lastQuiz = (id) =>
    attempts?.find((a) => a.subjects?.length === 1 && a.subjects[0] === id)

  const today = todayISO()
  const overdue = upcoming?.filter((m) => m.dueDate < today) ?? []
  const next = upcoming?.filter((m) => m.dueDate >= today).slice(0, 3) ?? []

  // Wait for the saved subjects so the page never flashes the generic version.
  if (subjects === undefined) return null

  // With subjects chosen, practice and notes are already one tap away above.
  const tools = hasSubjects
    ? REVISE.filter((f) => f.to !== '/practice' && f.to !== '/cheatsheets')
    : REVISE

  return (
    <div>
      <header className="mb-8 pt-1">
        <p className="font-mono text-xs uppercase tracking-wider text-slate-400 lg:hidden">
          MYP <span className="hl text-slate-700">56</span>
        </p>
        <h1 className="mt-2 font-serif text-[2.1rem] font-semibold leading-tight tracking-tight text-slate-900 lg:mt-0">
          {greeting()}
          {name ? `, ${name}` : ''}.
        </h1>
        {!hasSubjects && (
          <p className="mt-2 text-[15px] text-slate-600">
            <Link to="/onboarding" className="font-medium text-indigo-700 underline underline-offset-2">
              Choose your subjects
            </Link>{' '}
            to make this page yours.
          </p>
        )}
      </header>

      {(overdue.length > 0 || next.length > 0) && (
        <section className="mb-8 border-l-2 border-amber-400 bg-amber-50/60 px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-800">Personal Project deadlines</h2>
          <ul className="mt-1.5 space-y-1">
            {[...overdue, ...next].map((m) => (
              <li key={m.id} className="flex items-baseline gap-2 text-sm">
                <span className={m.dueDate < today ? 'font-medium text-rose-700' : 'text-slate-700'}>
                  {m.title}
                </span>
                <span className="ml-auto shrink-0 font-mono text-xs text-slate-500">
                  {m.dueDate < today ? 'overdue' : formatDate(m.dueDate)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasSubjects && (
        <section className="mb-10">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="text-sm font-medium text-slate-500">Your subjects</h2>
            <Link to="/onboarding" className="text-sm text-slate-500 hover:text-slate-900">
              Edit
            </Link>
          </div>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {subjects.map((id) => {
              const last = lastQuiz(id)
              return (
                <li key={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5">
                  <div className="min-w-0 flex-1 basis-40">
                    <h3 className="font-serif text-xl font-semibold text-slate-900">
                      {subjectDisplayName(id)}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {id === 'mathematics' && mathsLevel
                        ? `${mathsLevel === 'extended' ? 'Extended' : 'Standard'}. `
                        : ''}
                      {last ? `Last quiz: ${last.correct}/${last.total}` : 'No quizzes yet'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/cheatsheets?subject=${id}`}
                      className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-slate-500"
                    >
                      Notes
                    </Link>
                    <Link
                      to={`/practice?subject=${id}`}
                      className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                      Practise
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="mb-10">
        <h2 className="mb-2 text-sm font-medium text-slate-500">{hasSubjects ? 'Exam prep' : 'Revise'}</h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {tools.map((f) => (
            <Link key={f.to} to={f.to} className="group flex items-start gap-4 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-serif text-xl font-semibold text-slate-900 group-hover:text-indigo-700">
                    {f.title}
                  </h3>
                  <span className="font-mono text-xs text-slate-500">{f.meta}</span>
                </div>
                <p className="mt-0.5 text-[15px] text-slate-600">{f.desc}</p>
              </div>
              <span className="pt-1 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600" aria-hidden>
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-2 text-sm font-medium text-slate-500">Coursework</h2>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {COURSEWORK.map((f) => (
            <Link key={f.to} to={f.to} className="group border-b border-slate-200 py-3">
              <h3 className="font-medium text-slate-900 group-hover:text-indigo-700">{f.title}</h3>
              <p className="text-sm text-slate-500">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {quizCount > 0 && (
        <p className="text-sm text-slate-500">
          You&apos;ve done {quizCount} quiz{quizCount === 1 ? '' : 'zes'} so far.
        </p>
      )}
    </div>
  )
}
