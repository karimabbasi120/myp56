// Shared pieces for the drawings in the notes. Every picture is 360 units wide,
// so its text is a readable size on a phone, and takes its main colour from the
// subject it belongs to (see [data-subject] in index.css).
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

export const C = {
  ink: '#2a2720', soft: '#6f6755', line: '#c7bea9', paper: '#fffdf8',
  main: 'var(--color-indigo-600)', tint: 'var(--color-indigo-100)', pale: 'var(--color-indigo-50)', mid: 'var(--color-indigo-300)',
  blue: '#2e6fba', sky: '#d6eaf6', water: '#62aedb', red: '#cf4a3c', orange: '#e58a2b', sun: '#f5bd3d',
  green: '#4f9a54', leaf: '#a9d08e', purple: '#7a4fa3', pink: '#e7a3b5', rock: '#b79a78', dark: '#8a6f51', sand: '#ecd9a6', grey: '#b9b4a8',
}

// When a figure is being used as a quiz, its labels turn into question marks:
// 'tags' hides labels with a pointer line, 'all' hides every label except notes in grey.
export const LabelsHidden = createContext(false)

export function T({ x, y, a = 'middle', s = 11, b, c = C.ink, halo, tag, children }) {
  const hidden = useContext(LabelsHidden)
  const [open, setOpen] = useState(false)
  const lines = [children].flat().join('').split('\n')
  if (hidden && !open && (tag || (hidden === 'all' && c !== C.soft))) {
    const left = a === 'start' ? x : a === 'end' ? x - 28 : x - 14
    const mid = y - s * 0.35 + ((lines.length - 1) * s * 1.18) / 2
    const show = () => setOpen(true)
    return (
      <g role="button" tabIndex={0} aria-label="Show this label" className="cursor-pointer" onClick={show}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), show())}>
        <rect x={left - 6} y={mid - 13} width="40" height="26" fill="transparent" />
        <rect x={left} y={mid - 8} width="28" height="16" rx="4" fill={C.main} stroke={C.paper} />
        <text x={left + 14} y={mid + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">?</text>
      </g>
    )
  }
  return (
    <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={b ? 600 : 400} fill={c}
      {...(halo && { stroke: C.paper, strokeWidth: 3, paintOrder: 'stroke', strokeLinejoin: 'round' })}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? s * 1.18 : 0}>{l}</tspan>)}
    </text>
  )
}

// A line or curve with an arrowhead, drawn by hand so it needs no shared ids.
export function A({ d, c = C.ink, w = 1.8, dash, both }) {
  const n = d.match(/-?[\d.]+/g).map(Number)
  const head = (x, y, fx, fy) => {
    const t = Math.atan2(y - fy, x - fx)
    const p = (o) => `${x - 7 * Math.cos(t + o)} ${y - 7 * Math.sin(t + o)}`
    return <path d={`M${p(0.45)}L${x} ${y}L${p(-0.45)}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  }
  const e = n.length
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
      {head(n[e - 2], n[e - 1], n[e - 4], n[e - 3])}
      {both && head(n[0], n[1], n[2], n[3])}
    </g>
  )
}

export const L = ({ d, c = C.ink, w = 1.5, f = 'none', dash, o }) => (
  <path d={d} fill={f} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o} strokeLinejoin="round" strokeLinecap="round" />
)
export const R = ({ x, y, w, h, f = C.tint, c = 'none', r = 4, sw = 1.5 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={c} strokeWidth={sw} />
export const O = ({ x, y, r, ry, f = C.tint, c = 'none', w = 1.5, dash, o }) => <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o} />

// A label with a thin line to the thing it names.
export const Tag = ({ x, y, to, a = 'start', children, s = 10.5 }) => (
  <g>
    <path d={`M${x + (a === 'start' ? -3 : a === 'end' ? 3 : 0)} ${y - 3.5}L${to[0]} ${to[1]}`} stroke={C.soft} strokeWidth="1" fill="none" />
    <circle cx={to[0]} cy={to[1]} r="1.8" fill={C.soft} />
    <T x={x} y={y} a={a} s={s} halo tag>{children}</T>
  </g>
)

// `live` is for models and games, which stand out from things you only read.
export function Frame({ title, caption, action, live, children }) {
  if (live) {
    return (
      <figure id={live} className="live scroll-mt-20 overflow-hidden rounded-xl border-2 border-indigo-200 bg-white pb-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
          <h4 className="flex items-center gap-2.5 font-serif text-xl font-semibold leading-snug text-indigo-800">
            <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M2 6h6M14 6h4M2 14h3M11 14h7" /><circle cx="11" cy="6" r="2.500" /><circle cx="8" cy="14" r="2.500" />
            </svg>
            {title}
          </h4>
          {action}
        </div>
        {children}
        {caption && <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{caption}</figcaption>}
      </figure>
    )
  }
  return (
    <figure className="rounded-lg border border-slate-200 bg-white p-4">
      {title && (
        <div className="mb-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <h4 className="font-serif text-lg font-semibold leading-snug text-indigo-700">{title}</h4>
          {action}
        </div>
      )}
      {children}
      {caption && <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{caption}</figcaption>}
    </figure>
  )
}

export const Svg = ({ h, label, role = 'img', children }) => (
  <svg viewBox={`0 0 360 ${h}`} role={role} aria-label={label} className="mx-auto block w-full max-w-[34rem] font-sans">{children}</svg>
)
