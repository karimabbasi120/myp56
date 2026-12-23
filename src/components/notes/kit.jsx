// Shared pieces for the drawings in the notes. Every picture is 360 units wide,
// so its text is a readable size on a phone, and takes its main colour from the
// subject it belongs to (see [data-subject] in index.css).
/* eslint-disable react-refresh/only-export-components */
export const C = {
  ink: '#2a2720', soft: '#6f6755', line: '#c7bea9', paper: '#fffdf8',
  main: 'var(--color-indigo-600)', tint: 'var(--color-indigo-100)', pale: 'var(--color-indigo-50)', mid: 'var(--color-indigo-300)',
  blue: '#2e6fba', sky: '#d6eaf6', water: '#62aedb', red: '#cf4a3c', orange: '#e58a2b', sun: '#f5bd3d',
  green: '#4f9a54', leaf: '#a9d08e', purple: '#7a4fa3', pink: '#e7a3b5', rock: '#b79a78', dark: '#8a6f51', sand: '#ecd9a6', grey: '#b9b4a8',
}

export function T({ x, y, a = 'middle', s = 11, b, c = C.ink, halo, children }) {
  const lines = [children].flat().join('').split('\n')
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
    <T x={x} y={y} a={a} s={s} halo>{children}</T>
  </g>
)

export function Frame({ title, caption, children }) {
  return (
    <figure className="rounded-lg border border-slate-200 bg-white p-4">
      {title && <h4 className="mb-3 font-serif text-lg font-semibold leading-snug text-indigo-700">{title}</h4>}
      {children}
      {caption && <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{caption}</figcaption>}
    </figure>
  )
}

export const Svg = ({ h, label, children }) => (
  <svg viewBox={`0 0 360 ${h}`} role="img" aria-label={label} className="mx-auto block w-full max-w-[34rem] font-sans">{children}</svg>
)
