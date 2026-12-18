import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SUBJECT_MODEL } from '../data/subjects'
import { getSetting, setSetting } from '../db'
import { Button, inputClass } from '../components/ui'

// Rendered both as a route (from More > My Subjects) and directly by Layout on
// first run. `onComplete` lets Layout re-check without a navigation.
export default function Onboarding({ onComplete, hideChrome = false }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [name, setName] = useState('')
  const [selected, setSelected] = useState([])
  const [levels, setLevels] = useState({})
  const setLevel = (key, id) => setLevels((l) => ({ ...l, [key]: id }))
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    Promise.all([
      getSetting('mySubjects', []),
      getSetting('mathsLevel', null),
      getSetting('languagePhase', null),
      getSetting('name', ''),
    ]).then(([subs, lvl, phase, savedName]) => {
      const saved = Array.isArray(subs) ? subs : []
      // Coming from the landing page, start with the subject tried there.
      const start = saved.length || !state?.subject ? saved : [state.subject]
      setSelected(start)
      setLevels({ mathsLevel: lvl, languagePhase: phase })
      setName(savedName ?? '')
      setLoaded(true)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function toggle(id) {
    const group = SUBJECT_MODEL.find((g) => g.subjects.some((s) => s.id === id))
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id)
      // In an exclusive group (Language Acquisition) only one subject may be
      // chosen, so selecting one deselects its siblings.
      if (group?.exclusive) {
        const siblings = group.subjects.map((s) => s.id)
        return [...prev.filter((s) => !siblings.includes(s)), id]
      }
      return [...prev, id]
    })
    // A levelled subject starts on its default level until one is picked.
    if (group?.levelled && !levels[group.levelKey]) setLevel(group.levelKey, group.defaultLevel)
  }

  async function complete() {
    await setSetting('name', name.trim())
    await setSetting('mySubjects', selected)
    for (const g of SUBJECT_MODEL.filter((x) => x.levelled)) {
      const chosen = g.subjects.some((s) => selected.includes(s.id))
      await setSetting(g.levelKey, chosen ? levels[g.levelKey] ?? g.defaultLevel : null)
    }
    await setSetting('onboarded', true)
    if (onComplete) onComplete()
    else navigate('/')
  }

  if (!loaded) return null

  return (
    <div className="pb-40 md:pb-28">
      <header className="mb-6">
        <h1 className="font-serif text-[2.1rem] font-semibold leading-tight tracking-tight text-slate-900">
          {hideChrome ? 'Set up your page' : 'My subjects'}
        </h1>
        <p className="mt-1.5 text-[15px] text-slate-600">
          Pick what you study. Practice, notes and mocks will follow. You can change this any time.
        </p>
      </header>

      <label className="mb-8 block text-sm font-semibold text-slate-700">
        First name <span className="font-normal text-slate-500">(optional, stays on this device)</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="given-name"
          maxLength={30}
          className={`${inputClass} mt-1.5 block font-normal sm:max-w-xs`}
        />
      </label>

      <div className="space-y-6">
        {SUBJECT_MODEL.map((g) => (
          <section key={g.group}>
            <h2 className="text-sm font-semibold text-slate-700">
              {g.groupName}
            </h2>
            <p className="mb-2 text-xs text-slate-400">{g.blurb}</p>
            <div className="flex flex-wrap gap-2">
              {g.subjects.map((s) => {
                const on = selected.includes(s.id)
                return (
                  <button
                    key={s.id}
                    onClick={() => toggle(s.id)}
                    aria-pressed={on}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                      on
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {s.name}
                    {g.levelled && on && (
                      <span className="ml-2 text-xs font-normal text-slate-300">
                        {g.levels.find((l) => l.id === (levels[g.levelKey] ?? g.defaultLevel))?.name}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Level picker appears once a subject in the group is selected. */}
            {g.levelled && g.subjects.some((s) => selected.includes(s.id)) && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500">Level:</span>
                {g.levels.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setLevel(g.levelKey, l.id)}
                    title={l.hint}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                      (levels[g.levelKey] ?? g.defaultLevel) === l.id
                        ? 'border-slate-900 bg-slate-900 font-medium text-white'
                        : 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {l.name}
                    {l.hint && <span className="ml-1.5 text-xs opacity-70">{l.hint}</span>}
                  </button>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Sticky footer action. Starts after the sidebar when there is one. */}
      <div
        className={`fixed inset-x-0 border-t border-slate-200 bg-white/95 p-4 backdrop-blur ${
          hideChrome
            ? 'bottom-0 pb-[max(1rem,env(safe-area-inset-bottom))]'
            : 'bottom-0 pb-[max(1rem,env(safe-area-inset-bottom))] sm:left-52 lg:left-60'
        }`}
      >
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <p className="flex-1 text-xs text-slate-500">
            {selected.length === 0
              ? 'Select at least one subject.'
              : `${selected.length} subject${selected.length === 1 ? '' : 's'} selected`}
          </p>
          <Button onClick={complete} disabled={selected.length === 0}>
            {hideChrome ? 'Done' : 'Save'}
          </Button>
        </div>
      </div>
    </div>
  )
}
