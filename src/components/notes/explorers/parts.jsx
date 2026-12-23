/* eslint-disable react-refresh/only-export-components */
// Controls shared by the live models.
import { useEffect, useRef, useState } from 'react'
import { Mini } from '../Interactive'

// Runs `step(seconds)` on every frame while the model is on screen. It starts
// paused for anyone who has asked their device for less motion. Pass `running` for
// something short that the student sets off, which then needs no pause button.
export function useFrames(step, running) {
  const auto = running === undefined
  const [on, setOn] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const ref = useRef(null)
  const latest = useRef(step)
  useEffect(() => { latest.current = step })
  useEffect(() => {
    if (!(auto ? on : running)) return
    let id = 0
    let last = 0
    const frame = (now) => {
      if (last) latest.current(Math.min(0.05, (now - last) / 1000))
      last = now
      id = requestAnimationFrame(frame)
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id)
      last = 0
      if (e.isIntersecting) id = requestAnimationFrame(frame)
    }, { rootMargin: '300px' })
    seen.observe(ref.current)
    return () => { seen.disconnect(); cancelAnimationFrame(id) }
  }, [on, auto, running])
  return <div ref={ref} className={auto ? 'mt-3 text-right' : undefined}>{auto && <Mini onClick={() => setOn(!on)}>{on ? 'Pause' : 'Play'}</Mini>}</div>
}

export const num = (v, dp = 0) =>
  Number(v.toFixed(dp)).toLocaleString('en-GB', { maximumFractionDigits: dp }).replace('-', '−')

export function Slider({ label, value, set, min, max, step = 1, show }) {
  return (
    <label className="block text-[15px] text-slate-700">
      <span className="flex justify-between gap-4">
        <span>{label}</span>
        <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-indigo-700">{show ?? num(value, 2)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={String(show ?? num(value, 2))}
        onChange={(e) => set(Number(e.target.value))} className="range w-full" style={{ '--at': (value - min) / (max - min) }} />
    </label>
  )
}

export const Controls = ({ children }) => <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">{children}</div>

export function Choice({ label, options, value, set }) {
  return (
    <div role="group" aria-label={label} className="text-[15px] text-slate-700">
      <span>{label}</span>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {options.map(([v, text]) => (
          <button key={String(v)} type="button" aria-pressed={v === value} onClick={() => set(v)}
            className={`rounded-md border px-3 py-2 text-sm font-medium transition active:translate-y-px ${v === value ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-500'}`}>
            {text}
          </button>
        ))}
      </div>
    </div>
  )
}

const ACROSS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-4' }
export function Facts({ items }) {
  return (
    <dl className={`mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-slate-200 pt-3.5 ${ACROSS[items.length] ?? ''}`}>
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="text-sm leading-snug text-slate-600">{k}</dt>
          <dd className="mt-0.5 text-lg font-semibold leading-tight tabular-nums text-slate-900">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

// One sentence that says what the numbers mean.
export const Says = ({ children }) => <p className="mt-3 text-[15px] leading-relaxed text-slate-800" aria-live="polite">{children}</p>

// Slides a number to its new value instead of jumping there.
export function useGlide(target, ms = 600) {
  const [v, setV] = useState(target)
  const now = useRef(target)
  useEffect(() => {
    const from = now.current
    const time = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : ms
    const start = performance.now()
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - start) / time))
      now.current = from + (target - from) * (1 - (1 - k) ** 3)
      setV(now.current)
      if (k < 1) id = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(id)
  }, [target, ms])
  return v
}

export const Note = ({ children }) => <p className="mt-1.5 text-sm text-slate-600">{children}</p>
