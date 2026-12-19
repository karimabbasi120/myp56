import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting } from '../db'
import { formatDate, todayISO } from '../components/ui'
import { countBySubject } from '../data/quizzes'
import SubjectIcon from '../components/SubjectIcon'
import { NOTES } from '../data/notes'
import { ALL_SUBJECT_IDS, subjectDisplayName } from '../data/subjects'

const EXAM_PREP = [
  { to: '/practice', title: 'Mixed practice', desc: 'Questions from several subjects at once.' },
  { to: '/mocks', title: 'Mock exams', desc: 'Full papers in the on-screen format, with a markscheme.' },
  { to: '/command-terms', title: 'Command terms', desc: 'What "evaluate", "justify" and "discuss" ask for.' },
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
  const languagePhase = useLiveQuery(() => getSetting('languagePhase', null), [])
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

  const shown = hasSubjects ? ALL_SUBJECT_IDS.filter((s) => subjects.includes(s)) : ALL_SUBJECT_IDS
  const counts = countBySubject(mathsLevel ?? 'standard', languagePhase ?? 'capable')

  return (
    <div>
      <header className="mb-8 pt-1">
        <h1 className="font-serif text-[2.1rem] font-semibold leading-tight tracking-tight text-slate-900">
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

      <section className="mb-12">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-sm font-medium text-slate-500">{hasSubjects ? 'Your subjects' : 'Subjects'}</h2>
          <Link to="/onboarding" className="text-sm text-slate-500 hover:text-slate-900">
            Edit
          </Link>
        </div>
        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {shown.map((id) => {
            const last = lastQuiz(id)
            return (
              <li key={id}>
                <Link to={`/subject/${id}`} className="group flex items-center gap-4 py-4">
                  <SubjectIcon id={id} className="h-6 w-6 text-slate-500 group-hover:text-indigo-700" />
                  <h3 className="flex-1 font-serif text-2xl font-semibold text-slate-900 group-hover:text-indigo-700">
                    {subjectDisplayName(id)}
                  </h3>
                  <span className="text-sm tabular-nums text-slate-500">
                    {last
                      ? `Last quiz ${last.correct}/${last.total}`
                      : `${NOTES[id].length} topics, ${counts[id]} questions`}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="mb-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        <LinkList title="Exam prep" items={EXAM_PREP} />
        <LinkList title="Coursework" items={COURSEWORK} />
      </div>

      {quizCount > 0 && (
        <p className="text-sm text-slate-500">
          You&apos;ve done {quizCount} quiz{quizCount === 1 ? '' : 'zes'} so far.
        </p>
      )}
    </div>
  )
}

function LinkList({ title, items }) {
  return (
    <section>
      <h2 className="mb-1 text-sm font-medium text-slate-500">{title}</h2>
      {items.map((f) => (
        <Link key={f.to} to={f.to} className="group block py-2.5">
          <h3 className="font-medium text-slate-900 group-hover:text-indigo-700">{f.title}</h3>
          <p className="text-sm text-slate-600">{f.desc}</p>
        </Link>
      ))}
    </section>
  )
}
