import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { NOTES, blockText } from '../data/notes'
import { questionsFor, topicsFor } from '../data/quizzes'
import { PRACTICE_CRITERIA } from '../data/practiceCriteria'
import { PAPER_TARGETS, duration } from '../data/mockGenerator'
import { subjectDisplayName, levelLabel } from '../data/subjects'
import { db, getSetting } from '../db'
import { loadDraft, draftSummary, okToReplace } from '../mockDraft'
import SubjectIcon from '../components/SubjectIcon'
import { Ask, Cover, Example, Ladder, MatchGame, Mini, QuickCheck, Sort, Spot } from '../components/notes/Interactive'
import { anchor } from '../components/notes/anchor'
import Explorer from '../components/notes/explorers'
import { Summary, Flow, Tree, Timeline, Cycle, Chart, Figure } from '../components/notes/Visuals'
import { Button, EmptyState, formatDate, inputClass, PaperSplit } from '../components/ui'

// Bullets like "Abrasion: rocks wear away the bed" get their first words picked out.
function Lead({ text }) {
  const m = text.match(/^([^.:"?]{2,42}):\s(.+)$/s)
  return m ? <><strong className="font-semibold text-slate-900">{m[1]}:</strong> {m[2]}</> : text
}

// Two short columns with no repeats can be played as a matching game.
const canMatch = (rows) =>
  rows.length >= 4 && rows.every((r) => r.length === 2 && r[0].length < 60 && r[1].length < 110) &&
  [0, 1].every((c) => new Set(rows.map((r) => r[c])).size === rows.length)

// Wide tables would run off a phone, so there each row becomes a small card.
function Table({ b }) {
  const [testing, setTesting] = useState(false)
  const [matching, setMatching] = useState(false)
  const cells = b.rows.flat()
  const wordy = cells.reduce((n, c) => n + c.length, 0) / cells.length > 11
  const cards = b.head.length > 2 && wordy
  if (matching) return <div className="rounded-xl border-2 border-indigo-200 bg-white p-4"><MatchGame pairs={b.rows} onDone={() => setMatching(false)} /></div>
  return (
    <div>
      {b.rows.length > 2 && (
        <div className="mb-2 flex flex-wrap justify-end gap-2">
          {canMatch(b.rows) && !matching && <Mini onClick={() => setMatching(true)}>Match the pairs</Mini>}
          <Mini aria-pressed={testing} onClick={() => setTesting(!testing)}>{testing ? 'Show everything' : 'Cover and test me'}</Mini>
        </div>
      )}
      {cards && (
        <div className="space-y-2.5 sm:hidden">
          {b.rows.map((r, i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="bg-indigo-100 px-4 py-2 text-[15px] font-semibold text-indigo-900">{r[0]}</div>
              <dl className="space-y-1.5 px-4 py-2.5 text-[15px] leading-snug">
                {r.slice(1).map((c, j) => c && (
                  <div key={j}>
                    <dt className="text-[13px] text-slate-500">{b.head[j + 1]}</dt>
                    <dd className="text-slate-800"><Cover key={testing} on={testing}>{c}</Cover></dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
      <div className={`overflow-x-auto rounded-lg border border-slate-200 bg-white ${cards ? 'hidden sm:block' : ''}`}>
        <table className={`w-full text-left sm:text-[15px] ${b.head.length > 4 ? 'text-sm' : 'text-[15px]'}`}>
          <thead className="bg-indigo-100 text-indigo-900">
            <tr>{b.head.map((h, i) => <th key={i} className="px-1.5 py-2 first:pl-2.5 font-semibold sm:px-4">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700">
            {b.rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j} className={`px-1.5 py-2 first:pl-2.5 align-top sm:px-4 ${j ? '' : 'font-medium text-slate-900'}`}><Cover key={testing} on={testing && j > 0}>{c}</Cover></td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Terms({ b }) {
  const [testing, setTesting] = useState(false)
  const [matching, setMatching] = useState(false)
  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-slate-200 py-2 pl-4 pr-2">
        <h3 className="font-serif text-lg font-semibold text-indigo-700">Key words</h3>
        {!matching && (
          <div className="flex flex-wrap gap-2">
            {canMatch(b.items) && <Mini onClick={() => setMatching(true)}>Match the pairs</Mini>}
            <Mini aria-pressed={testing} onClick={() => setTesting(!testing)}>{testing ? 'Show everything' : 'Cover and test me'}</Mini>
          </div>
        )}
      </div>
      {matching ? <div className="p-4"><MatchGame pairs={b.items} onDone={() => setMatching(false)} /></div> : <dl className="divide-y divide-slate-200">
        {b.items.map(([t, d]) => (
          <div key={t} className="grid gap-0.5 px-4 py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-3">
            <dt className="text-[15px] font-semibold text-indigo-700">{t}</dt>
            <dd className="text-[15px] leading-relaxed text-slate-700"><Cover key={testing} on={testing}>{d}</Cover></dd>
          </div>
        ))}
      </dl>}
    </div>
  )
}

const DOING = new Set(['explore', 'sort', 'spot', 'ladder'])

// Links from the top of a topic to the things you can do in it.
function HandsOn({ blocks }) {
  const items = blocks.filter((b) => DOING.has(b.type))
  if (!items.length) return null
  return (
    <nav aria-label="Things to try in this topic" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-slate-500">Try it yourself</span>
      {items.map((b) => (
        <Mini key={b.title} onClick={() => {
          const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
          document.getElementById(anchor(b.title))?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
        }}>{b.title}</Mini>
      ))}
    </nav>
  )
}

function Block({ b }) {
  switch (b.type) {
    case 'text':
      return <p className="text-base leading-relaxed text-slate-700">{b.text}</p>

    case 'list':
      return (
        <div>
          {b.heading && <h3 className="mb-2 font-serif text-xl font-semibold leading-snug text-indigo-700">{b.heading}</h3>}
          <ul className="list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-700 marker:text-indigo-400">
            {b.items.map((it, i) => <li key={i}><Lead text={it} /></li>)}
          </ul>
        </div>
      )

    case 'terms':
      return <Terms b={b} />
    case 'ask':
      return <Ask b={b} />
    case 'sort':
      return <Sort b={b} />
    case 'spot':
      return <Spot b={b} />
    case 'ladder':
      return <Ladder b={b} />
    case 'explore':
      return <Explorer b={b} />

    case 'formulas':
      return (
        <div className="overflow-hidden rounded-lg border border-indigo-200 bg-indigo-50">
          <div className="bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-900">Formulas</div>
          <ul className="divide-y divide-indigo-100">
            {b.items.map(([f, note]) => (
              <li key={f} className="px-4 py-2.5">
                <div className="text-base font-medium leading-snug text-slate-900">{f}</div>
                {note && <div className="mt-0.5 text-sm leading-snug text-slate-600">{note}</div>}
              </li>
            ))}
          </ul>
        </div>
      )

    case 'example':
      return <Example b={b} />

    case 'table':
      return <Table b={b} />

    case 'summary': return <Summary b={b} />
    case 'flow': return <Flow b={b} />
    case 'tree': return <Tree b={b} />
    case 'timeline': return <Timeline b={b} />
    case 'cycle': return <Cycle b={b} />
    case 'chart': return <Chart b={b} />
    case 'figure': return <Figure b={b} />

    case 'watch':
      return (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-relaxed text-amber-950">
          <div className="font-semibold">Watch out</div>
          <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
            {b.items.map((it, i) => <li key={i}>{it}</li>)}
          </ul>
        </div>
      )

    case 'tip':
      return (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-[15px] leading-relaxed text-emerald-950">
          <span className="font-semibold">Exam tip: </span>
          {b.text}
        </div>
      )

    default:
      return null
  }
}

const TABS = [
  ['notes', 'Notes'],
  ['quizzes', 'Quizzes'],
  ['mocks', 'Mocks'],
]

const primary =
  'shrink-0 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700'

const tile =
  'group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-400'

// Topics about how the exam works rather than what is in it, shown apart.
const EXAM_SKILLS = new Set([
  'The exam', 'Historical concepts', 'Investigating', 'Communicating', 'Working with sources',
  'Fieldwork and investigating', 'Geographical skills', 'Planning investigations',
  'Data and evaluation', 'Impacts of science', 'Patterns and sequences', 'Maths in real life',
])

const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const splitTopics = (topics, nameOf) =>
  [
    ['Topics', topics.filter((t) => !EXAM_SKILLS.has(nameOf(t)))],
    ['Exam skills', topics.filter((t) => EXAM_SKILLS.has(nameOf(t)))],
  ].filter(([, list]) => list.length)

// Latest score per topic, from quizzes on just that topic.
function useLastScores(subject) {
  const attempts = useLiveQuery(() => db.quizAttempts.orderBy('date').reverse().toArray(), [])
  return (topic) =>
    attempts?.find((a) => a.topic === topic && a.subjects?.length === 1 && a.subjects[0] === subject)
}

// One subject. Opens on three choices; ?tab= shows notes, quizzes or mocks,
// and /notes/:topic a single topic. Everything is in the address, so the back
// button works. /cheatsheets?subject=... is the old address for the notes.
export default function Subject() {
  const { id, topic } = useParams()
  const [params] = useSearchParams()
  const asked = id ?? params.get('subject')
  const subject = NOTES[asked] ? asked : 'biology'
  const wanted = params.get('tab') ?? (id ? null : 'notes')
  const tab = topic ? 'notes' : TABS.some(([t]) => t === wanted) ? wanted : null
  const section = topic && NOTES[subject].find((s) => slug(s.title) === topic)

  const [mathsLevel, setMathsLevel] = useState('standard')
  const [languagePhase, setLanguagePhase] = useState('capable')
  useEffect(() => {
    getSetting('mathsLevel', 'standard').then((l) => setMathsLevel(l ?? 'standard'))
    getSetting('languagePhase', 'capable').then((p) => setLanguagePhase(p ?? 'capable'))
  }, [])
  const level = levelLabel(subject, { mathsLevel, languagePhase })

  const name = subjectDisplayName(subject)
  if (!tab) return <Overview subject={subject} mathsLevel={mathsLevel} languagePhase={languagePhase} level={level} />

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <Link to={`/subject/${subject}`} className="flex items-center gap-3 text-slate-900 hover:text-indigo-700">
          <SubjectIcon id={subject} className="h-6 w-6 text-indigo-600" />
          <span className="font-serif text-2xl font-semibold tracking-tight">{name}</span>
        </Link>
        <nav className="flex rounded-lg border border-slate-200 bg-white p-1" aria-label={`${name} sections`}>
          {TABS.map(([t, label]) => (
            <Link
              key={t}
              to={`/subject/${subject}?tab=${t}`}
              aria-current={tab === t ? 'page' : undefined}
              className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                tab === t ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      {section && <Topic key={`${subject}/${topic}`} mathsLevel={mathsLevel} languagePhase={languagePhase} subject={subject} section={section} />}
      {tab === 'notes' && !section && <NotesTab subject={subject} />}
      {tab === 'quizzes' && <QuizzesTab subject={subject} mathsLevel={mathsLevel} languagePhase={languagePhase} level={level} />}
      {tab === 'mocks' && <MocksTab subject={subject} level={level} />}
    </div>
  )
}

function Overview({ subject, mathsLevel, languagePhase, level }) {
  const lastFor = useLastScores(subject)
  const spec = PAPER_TARGETS[subject]
  const topics = topicsFor({ subjects: [subject], mathsLevel, languagePhase })
  const order = NOTES[subject].map((s) => s.title)
  topics.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))

  // Weakest topic so far, or the first one not tried yet.
  const scored = topics
    .map((t) => ({ ...t, last: lastFor(t.name) }))
    .filter((t) => t.last && t.last.correct / t.last.total < 0.7)
    .sort((a, b) => a.last.correct / a.last.total - b.last.correct / b.last.total)
  const next = scored[0] ?? topics.find((t) => !lastFor(t.name))

  const cards = [
    ['notes', 'Notes', `${NOTES[subject].length} topics`, <path key="i" d="M5 4.500h14M5 9.500h14M5 14.500h14M5 19.500h8" />],
    ['quizzes', 'Quizzes', `${questionsFor({ subjects: [subject], mathsLevel, languagePhase }).length} questions`, <path key="i" d="M4 12.500l5 5L20 6.500" />],
    ['mocks', 'Mocks', spec ? `${spec.total} marks, ${duration(spec.minutes)}` : 'None yet', <g key="i"><circle cx="12" cy="12" r="8.500" /><path d="M12 7v5l3.500 2" /></g>],
  ]

  return (
    <div>
      <header className="mb-8 flex items-center gap-4">
        <SubjectIcon id={subject} className="h-9 w-9 text-indigo-700" />
        <h1 className="font-serif text-[2.6rem] font-semibold leading-none tracking-tight text-slate-900">
          {subjectDisplayName(subject)}
        </h1>
        {level && <span className="self-end text-[15px] text-slate-600">{level}</span>}
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(([t, title, meta, art]) => (
          <Link key={t} to={`/subject/${subject}?tab=${t}`} className={`${tile} sm:min-h-44`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {art}
            </svg>
            <h2 className="mt-auto pt-6 font-serif text-2xl font-semibold text-slate-900">{title}</h2>
            <p className="mt-0.5 text-sm text-slate-600">{meta}</p>
          </Link>
        ))}
      </div>

      {next && (
        <section className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <div>
            <p className="text-sm text-slate-500">
              {next.last ? `Worth another look. Last quiz ${next.last.correct}/${next.last.total}` : 'Up next'}
            </p>
            <h2 className="mt-0.5 text-lg font-medium text-slate-900">{next.name}</h2>
          </div>
          <div className="flex gap-2">
            <Link to={`/subject/${subject}/notes/${slug(next.name)}`} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-500">
              Read
            </Link>
            <Link to={`/subject/${subject}/quiz?topic=${encodeURIComponent(next.name)}`} className={primary}>Quiz</Link>
          </div>
        </section>
      )}
    </div>
  )
}

function NotesTab({ subject }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  // While searching, each tile shows the first line that matches.
  const found = useMemo(
    () =>
      NOTES[subject]
        .map((sec) => {
          if (!q || sec.title.toLowerCase().includes(q)) return { sec }
          const text = sec.blocks.map(blockText).find((x) => x.toLowerCase().includes(q))
          if (!text) return null
          const at = text.toLowerCase().indexOf(q)
          const from = at < 40 ? 0 : text.indexOf(' ', at - 40) + 1
          return { sec, snippet: `${from ? '...' : ''}${text.slice(from, at + 60).trim()}...` }
        })
        .filter(Boolean),
    [subject, q],
  )

  return (
    <>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search these notes"
        className={`${inputClass} mb-8 py-2.5`}
        aria-label={`Search ${subjectDisplayName(subject)} notes`}
      />
      {found.length === 0 && (
        <EmptyState title="Nothing matches that" hint="Try a different word, or clear the search." />
      )}
      {splitTopics(found, (f) => f.sec.title).map(([title, list]) => (
        <section key={title} className="mb-8">
          <h2 className="mb-3 text-sm font-medium text-slate-500">{title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map(({ sec, snippet }) => (
              <Link key={sec.title} to={`/subject/${subject}/notes/${slug(sec.title)}`} className={`${tile} sm:min-h-24`}>
                <h3 className="font-serif text-lg font-semibold leading-snug text-indigo-700">
                  {sec.title}
                </h3>
                {sec.level === 'extended' && <p className="mt-1 text-sm text-slate-500">Extended</p>}
                {snippet && <p className="mt-1.5 break-words text-sm text-slate-600">{snippet}</p>}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

// One topic's notes on a page of their own.
function Topic({ subject, section, mathsLevel, languagePhase }) {
  const all = NOTES[subject]
  const next = all[all.indexOf(section) + 1]
  const hasQuiz = topicsFor({ subjects: [subject], mathsLevel: 'extended', languagePhase }).some((t) => t.name === section.title)

  return (
    <article>
      <div className="read-bar" aria-hidden />
      <Link to={`/subject/${subject}?tab=notes`} className="text-sm text-slate-500 hover:text-slate-900">
        All topics
      </Link>
      <h1 className="mb-6 mt-1.5 font-serif text-[2.1rem] font-semibold leading-tight tracking-tight text-slate-900">
        {section.title}
      </h1>
      <div className="space-y-8">
        {section.blocks.map((b, i) => (
          <Fragment key={i}>
            <Block b={b} />
            {i === 0 && <HandsOn blocks={section.blocks} />}
          </Fragment>
        ))}
      </div>
      <QuickCheck
        key={`${mathsLevel}/${languagePhase}`}
        subject={subject}
        topic={section.title}
        mathsLevel={section.level === 'extended' ? 'extended' : mathsLevel}
        languagePhase={languagePhase}
      />
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        {hasQuiz ? (
          <Link to={`/subject/${subject}/quiz?topic=${encodeURIComponent(section.title)}`} className={primary}>
            Quiz me on this
          </Link>
        ) : <span />}
        {next && (
          <Link to={`/subject/${subject}/notes/${slug(next.title)}`} className="group text-right">
            <span className="block text-sm text-slate-500">Next topic</span>
            <span className="font-medium text-slate-900 group-hover:text-indigo-700">{next.title}</span>
          </Link>
        )}
      </footer>
      <p className="mt-8 text-xs text-slate-500">
        Schools choose some of their own MYP content, so check these against your class notes too.
      </p>
    </article>
  )
}

function QuizzesTab({ subject, mathsLevel, languagePhase, level }) {
  const lastFor = useLastScores(subject)
  const total = questionsFor({ subjects: [subject], mathsLevel, languagePhase }).length
  const topics = topicsFor({ subjects: [subject], mathsLevel, languagePhase })
  // Same order as the notes, so students can work down both together.
  const order = NOTES[subject].map((s) => s.title)
  topics.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <h2 className="font-serif text-xl font-semibold text-slate-900">Everything, mixed up</h2>
          <p className="mt-0.5 text-sm text-slate-600">10 questions, picked from {total}{level && ` at ${level} level`}.
            {level && (
              <>
                {' '}
                <Link to="/onboarding" className="underline underline-offset-2 hover:text-slate-900">Change level</Link>
              </>
            )}
          </p>
        </div>
        <Link to={`/subject/${subject}/quiz`} className={primary}>Start</Link>
      </div>

      {splitTopics(topics, (t) => t.name).map(([title, list]) => (
        <section key={title} className="mb-8">
          <h2 className="mb-3 text-sm font-medium text-slate-500">{title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((t) => {
              const last = lastFor(t.name)
              return (
                <Link
                  key={t.name}
                  to={`/subject/${subject}/quiz?topic=${encodeURIComponent(t.name)}`}
                  className={`${tile} sm:min-h-28`}
                >
                  <h3 className="font-serif text-lg font-semibold leading-snug text-indigo-700">
                    {t.name}
                  </h3>
                  <div className="mt-auto pt-3">
                    {last && (
                      <div className="mb-1.5 h-1 bg-slate-200">
                        <div className="h-1 bg-indigo-600" style={{ width: `${(last.correct / last.total) * 100}%` }} />
                      </div>
                    )}
                    <p className="text-sm tabular-nums text-slate-500">
                      {last ? `Last time ${last.correct}/${last.total}` : `${t.count} questions`}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      ))}

      <h2 className="mb-3 text-sm font-medium text-slate-500">
        {subject === 'french' || subject === 'spanish' ? 'By skill' : 'By criterion'}
      </h2>
      <div className="flex flex-wrap gap-2">
        {(PRACTICE_CRITERIA[subject] ?? []).map((c) => (
          <Link
            key={c.id}
            to={`/subject/${subject}/quiz?criterion=${c.id}`}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 transition-colors hover:border-slate-400"
          >
            {'VG'.includes(c.id) ? c.name : `${c.id}: ${c.name}`}
          </Link>
        ))}
      </div>
    </>
  )
}

function MocksTab({ subject, level }) {
  const navigate = useNavigate()
  const draft = loadDraft(subject)
  const spec = PAPER_TARGETS[subject]
  const past = useLiveQuery(
    () => db.mockAttempts.where('subject').equals(subject).reverse().sortBy('date'),
    [subject],
  )

  if (!spec) {
    return (
      <EmptyState
        title={`No ${subjectDisplayName(subject)} mocks yet`}
        hint="There are papers for English, French, Spanish, maths, the sciences, history and geography so far."
      />
    )
  }
  return (
    <>
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-serif text-xl font-semibold text-slate-900">On-screen examination</h2>
        <p className="mt-0.5 text-sm text-slate-600">
          {level && `${level}, `}
          {spec.total} marks, {duration(spec.minutes)}
        </p>
        <PaperSplit perCriterion={spec.perCriterion} className="mt-5" />
        {draft && <p className="mt-6 text-sm text-slate-700">Unfinished paper: {draftSummary(draft)}</p>}
        <div className={`${draft ? 'mt-3' : 'mt-6'} flex flex-wrap gap-2`}>
          {draft && <Link to={`/subject/${subject}/mock`} className={primary}>Continue</Link>}
          <Button
            variant={draft ? 'secondary' : 'primary'}
            onClick={() => okToReplace(draft) && navigate(`/subject/${subject}/mock?new`)}
          >
            Start a new paper
          </Button>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Each paper is put together from a pool of questions, with a markscheme at the end. These are
        practice papers in the style of the exam, not IB past papers.
      </p>

      {past?.length > 0 && (
        <>
          <h2 className="mb-2 mt-9 text-sm font-medium text-slate-500">Papers you've done</h2>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {past.map((a) => (
              <li key={a.id} className="flex items-baseline justify-between gap-4 py-3.5">
                <span className="text-slate-700">{formatDate(a.date)}</span>
                <span className="font-medium tabular-nums text-slate-900">{a.score}/{a.total}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
