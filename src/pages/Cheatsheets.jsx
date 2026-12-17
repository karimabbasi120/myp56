import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { NOTES, blockText } from '../data/notes'
import { QUIZ_SUBJECTS, subjectName, topicsFor } from '../data/quizzes'
import { getSetting, setSetting } from '../db'
import { PageHeader, EmptyState, inputClass } from '../components/ui'

const SUBJECTS = QUIZ_SUBJECTS.filter((s) => NOTES[s.id])

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function Block({ b }) {
  switch (b.type) {
    case 'text':
      return <p className="text-[15px] leading-relaxed text-slate-700">{b.text}</p>

    case 'list':
      return (
        <div>
          {b.heading && <h4 className="mb-1.5 text-sm font-semibold text-slate-900">{b.heading}</h4>}
          <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-slate-700 marker:text-slate-400">
            {b.items.map((it, i) => <li key={i}>{it}</li>)}
          </ul>
        </div>
      )

    case 'terms':
      return (
        <dl className="divide-y divide-slate-100 rounded-lg border border-slate-200">
          {b.items.map(([t, d]) => (
            <div key={t} className="grid gap-0.5 px-3 py-2 sm:grid-cols-[11rem_1fr] sm:gap-3">
              <dt className="text-sm font-semibold text-slate-900">{t}</dt>
              <dd className="text-sm leading-relaxed text-slate-700">{d}</dd>
            </div>
          ))}
        </dl>
      )

    case 'formulas':
      return (
        <div className="rounded-lg border border-slate-200 bg-slate-50">
          <div className="border-b border-slate-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Formulas
          </div>
          <ul className="divide-y divide-slate-200/70">
            {b.items.map(([f, note]) => (
              <li key={f} className="px-3 py-2">
                <div className="text-[15px] font-medium leading-snug text-slate-900">{f}</div>
                {note && <div className="mt-0.5 text-[13px] leading-snug text-slate-500">{note}</div>}
              </li>
            ))}
          </ul>
        </div>
      )

    case 'example':
      return (
        <div className="rounded-lg border-l-4 border-indigo-300 bg-indigo-50/50 px-3 py-2 text-sm">
          <div className="font-semibold text-slate-900">Worked example</div>
          <p className="mt-0.5 text-slate-800">{b.question}</p>
          <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-slate-700">
            {b.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
          {b.answer && <p className="mt-1 font-medium text-slate-900">Answer: {b.answer}</p>}
        </div>
      )

    case 'table':
      return (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>{b.head.map((h, i) => <th key={i} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j} className="px-3 py-1.5 align-top">{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'watch':
      return (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          <div className="font-semibold">Watch out</div>
          <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
            {b.items.map((it, i) => <li key={i}>{it}</li>)}
          </ul>
        </div>
      )

    case 'tip':
      return (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-950">
          <span className="font-semibold">Exam tip: </span>
          {b.text}
        </div>
      )

    default:
      return null
  }
}

export default function Cheatsheets() {
  const [subject, setSubject] = useState('biology')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState({})
  const [mathsLevel, setMathsLevel] = useState('standard')
  const [params] = useSearchParams()

  useEffect(() => {
    Promise.all([
      getSetting('cheatsheetSubject', 'biology'),
      getSetting('mathsLevel', 'standard'),
    ]).then(([s, lvl]) => {
      // A link from the home page (?subject=history) wins.
      const linked = params.get('subject')
      if (NOTES[linked]) setSubject(linked)
      else if (NOTES[s]) setSubject(s)
      setMathsLevel(lvl ?? 'standard')
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function pick(id) {
    setSubject(id)
    setQuery('')
    setOpen({})
    setSetting('cheatsheetSubject', id)
  }

  // Which sections have practice questions behind them.
  const practiceUnits = useMemo(
    () => new Set(topicsFor({ subjects: [subject], mathsLevel: 'extended' }).map((t) => t.name)),
    [subject],
  )

  const sections = useMemo(() => {
    const all = NOTES[subject] ?? []
    const q = query.trim().toLowerCase()
    if (!q) return all
    return all
      .map((sec) => {
        if (sec.title.toLowerCase().includes(q)) return sec
        const blocks = sec.blocks.filter((b) => blockText(b).toLowerCase().includes(q))
        return blocks.length ? { ...sec, blocks } : null
      })
      .filter(Boolean)
  }, [subject, query])

  const searching = query.trim().length > 0
  const isOpen = (title) => searching || open[title]

  return (
    <div>
      <PageHeader
        title="Notes"
        subtitle="Topic by topic, matched to the practice questions. Open a section, then test yourself on it."
      />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            onClick={() => pick(s.id)}
            className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
              subject === s.id
                ? 'border-slate-900 bg-slate-900 font-medium text-white'
                : 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${subjectName(subject)} notes…`}
        className={`${inputClass} mb-4`}
        aria-label="Search notes"
      />

      {sections.length === 0 ? (
        <EmptyState title="No matching notes" hint="Try a different word, or clear the search." />
      ) : (
        <div className="border-t border-slate-200">
          {sections.map((sec) => {
            const expanded = isOpen(sec.title)
            const extOnly = sec.level === 'extended'
            return (
              <section
                key={sec.title}
                id={slug(sec.title)}
                className="scroll-mt-4 border-b border-slate-200"
              >
                <button
                  onClick={() => setOpen((o) => ({ ...o, [sec.title]: !o[sec.title] }))}
                  className="group flex w-full items-center justify-between gap-3 py-3.5 text-left"
                  aria-expanded={expanded}
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <h2 className="font-serif text-lg font-semibold text-slate-900 group-hover:text-indigo-700">{sec.title}</h2>
                    {extOnly && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">Extended</span>
                    )}
                  </span>
                  <span className="font-mono text-lg text-slate-400" aria-hidden>{expanded ? '−' : '+'}</span>
                </button>

                {expanded && (
                  <div className="space-y-3 pb-6 pt-1">
                    {extOnly && mathsLevel !== 'extended' && (
                      <p className="text-xs text-slate-500">This is Extended maths. You can skip it if you take Standard.</p>
                    )}
                    {sec.blocks.map((b, i) => <Block key={i} b={b} />)}
                    {practiceUnits.has(sec.title) && (
                      <Link
                        to={`/practice?subject=${subject}&topic=${encodeURIComponent(sec.title)}`}
                        className="inline-block pt-1 text-sm font-medium text-indigo-700 hover:underline"
                      >
                        Practise {sec.title.toLowerCase()} questions →
                      </Link>
                    )}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      )}

      <p className="mt-4 text-xs text-slate-400">
        Schools choose some of their own MYP content, so check these against your class notes too.
      </p>
    </div>
  )
}
