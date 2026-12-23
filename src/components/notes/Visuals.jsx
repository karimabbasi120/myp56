import { Children, useState } from 'react'
import { C, T, A, L, Tag, Frame, Svg, LabelsHidden } from './kit'
import { Cover, Mini, Orderable } from './Interactive'
import FIGURES from './figures'

export function Summary({ b }) {
  return (
    <div className="rounded-xl bg-indigo-600 px-5 py-5 text-white sm:px-6">
      <h2 className="font-serif text-xl font-semibold">In 60 seconds</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed marker:text-white/60">
        {b.items.map((it) => <li key={it}>{it}</li>)}
      </ul>
    </div>
  )
}

// Steps headed by dates would give the order away, so the game shows only what happened.
const dated = (items) => items.every(([head]) => /\d/.test(head))

export function Flow({ b }) {
  const pairs = b.items.map((it) => (Array.isArray(it) ? it : [it, '']))
  const plain = pairs.map(([head, text]) => (dated(pairs) && text ? text : head))
  return (
    <Orderable b={b} items={plain}>
      <ol>
        {b.items.map((it, i) => {
          const [head, text] = Array.isArray(it) ? it : [it]
          return (
            <li key={head} className="relative flex gap-3 pb-4 last:pb-0">
              {i < b.items.length - 1 && <span className="absolute bottom-0 left-[13px] top-7 w-0.5 bg-indigo-200" aria-hidden />}
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">{i + 1}</span>
              <div className="pt-0.5 text-[15px] leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">{head}</span>
                {text && <span className="block">{text}</span>}
              </div>
            </li>
          )
        })}
      </ol>
    </Orderable>
  )
}

const WIDTH = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4', 5: 'sm:grid-cols-3 lg:grid-cols-5', 6: 'sm:grid-cols-3' }

// Branches run down the side on a phone and across on a wider screen.
export function Tree({ b }) {
  const [testing, setTesting] = useState(false)
  return (
    <Frame title={b.title} caption={b.caption} action={<Mini aria-pressed={testing} onClick={() => setTesting(!testing)}>{testing ? 'Show everything' : 'Cover and test me'}</Mini>}>
      <div className="inline-block rounded-md bg-indigo-600 px-3.5 py-2 text-[15px] font-semibold text-white">{b.root}</div>
      <div className="ml-4 hidden h-4 w-0.5 bg-indigo-300 sm:block" aria-hidden />
      <ul className={`ml-4 grid gap-y-3 border-l-2 border-indigo-300 pt-4 sm:ml-0 sm:gap-y-5 sm:border-l-0 sm:pt-0 ${WIDTH[b.items.length] ?? 'sm:grid-cols-3'}`}>
        {b.items.map(([head, leaves]) => (
          <li key={head} className="relative pl-5 sm:border-t-2 sm:border-indigo-300 sm:pl-0 sm:pr-4 sm:pt-3">
            <span className="absolute left-0 top-4 h-0.5 w-4 bg-indigo-300 sm:left-4 sm:top-0 sm:h-3 sm:w-0.5" aria-hidden />
            <div className="rounded-md bg-indigo-100 px-3 py-1.5 text-sm font-semibold text-indigo-900">{head}</div>
            <ul className="mt-1.5 space-y-1 border-l-2 border-indigo-100 pl-3 text-sm leading-snug text-slate-700">
              {leaves.map((x) => <li key={x}><Cover key={testing} on={testing}>{x}</Cover></li>)}
            </ul>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

export function Timeline({ b }) {
  return (
    <Orderable b={b} items={b.items.map(([, what]) => what)}>
      <ol>
        {b.items.map(([when, what]) => (
          <li key={when + what} className="grid grid-cols-[4.75rem_1rem_1fr] gap-x-2 sm:grid-cols-[6.5rem_1rem_1fr]">
            <span className="py-1.5 text-right text-sm font-semibold tabular-nums text-indigo-700">{when}</span>
            <span className="relative flex justify-center" aria-hidden>
              <span className="absolute inset-y-0 w-0.5 bg-indigo-200" />
              <span className="relative mt-2.5 h-3 w-3 rounded-full border-2 border-white bg-indigo-600" />
            </span>
            <span className="py-1.5 text-[15px] leading-snug text-slate-800">{what}</span>
          </li>
        ))}
      </ol>
    </Orderable>
  )
}

export function Cycle({ b }) {
  const n = b.items.length
  const ry = n > 4 ? 138 : 104
  const cy = ry + 34
  const at = (t) => [180 + 122 * Math.cos(t), cy + ry * Math.sin(t)]
  const gap = (2 * Math.PI) / n
  return (
    <Frame title={b.title} caption={b.caption}>
      <Svg h={cy * 2} label={`${b.title}: ${b.items.join(', then ').replaceAll('\n', ' ')}`}>
        {b.items.map((_, i) => {
          const t = -Math.PI / 2 + i * gap
          const [x1, y1] = at(t + gap * 0.36)
          const [xm, ym] = at(t + gap * 0.5)
          const [x2, y2] = at(t + gap * 0.64)
          return <A key={i} d={`M${x1} ${y1}Q${xm} ${ym} ${x2} ${y2}`} c="var(--color-indigo-500)" w={2.4} />
        })}
        {b.items.map((it, i) => {
          const [x, y] = at(-Math.PI / 2 + i * gap)
          const lines = it.split('\n').length
          return (
            <g key={it}>
              <rect x={x - 56} y={y - 9 - lines * 6.5} width="112" height={18 + lines * 13} rx="6" fill={C.tint} />
              <T x={x} y={y + 4 - (lines - 1) * 6.5} s={11}>{it}</T>
            </g>
          )
        })}
        {b.centre && <T x={180} y={cy + 4 - (b.centre.split('\n').length - 1) * 7} s={13} b c={C.main}>{b.centre}</T>}
      </Svg>
    </Frame>
  )
}

const smooth = (p) =>
  p.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}`
    const [a, q, r] = [p[i - 2] ?? p[i - 1], p[i - 1], p[i + 1] ?? p[i]]
    return `${d}C${q[0] + (x - a[0]) / 6} ${q[1] + (y - a[1]) / 6} ${x - (r[0] - q[0]) / 6} ${y - (r[1] - q[1]) / 6} ${x} ${y}`
  }, '')

// A sketch graph. Points run from 0 to 100 on both axes; `cross` moves the axes
// into the middle for graphs with negative values.
export function Chart({ b }) {
  const X = (x) => 40 + x * 3.05
  const Y = (y) => 192 - y * 1.75
  const [ox, oy] = b.cross ?? [0, 0]
  const colour = (c, i) => C[c] ?? [C.main, C.red, C.blue][i % 3]
  return (
    <Frame title={b.title} caption={b.caption}>
      <Svg h={222} label={`Graph of ${b.y} against ${b.x}. ${b.caption ?? ''}`}>
        {(b.zones ?? []).map(([x1, x2, text], i) => (
          <g key={text}>
            <rect x={X(x1)} y={Y(100)} width={(x2 - x1) * 3.05} height={175} fill={i % 2 ? C.paper : C.pale} />
            <T x={X((x1 + x2) / 2)} y={Y(100) + 11} s={9.5} c={C.soft}>{text}</T>
          </g>
        ))}
        {(b.bars ?? []).map(([x1, x2, h, c], i) => (
          <rect key={i} x={X(x1)} y={Y(h)} width={(x2 - x1) * 3.05} height={h * 1.75} fill={C[c] ?? C.mid} stroke={C.paper} strokeWidth="1.5" />
        ))}
        {(b.guides ?? []).map(([x1, y1, x2, y2]) => <L key={`${x1},${y1},${x2},${y2}`} d={`M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}`} c={C.soft} w={1} dash="4 3" />)}
        <A d={`M${X(0)} ${Y(oy)}L${X(101)} ${Y(oy)}`} w={1.5} />
        <A d={`M${X(ox)} ${Y(0)}L${X(ox)} ${Y(104)}`} w={1.5} />
        {(b.lines ?? []).map((l, i) => {
          const p = l.p.map(([x, y]) => [X(x), Y(y)])
          const d = l.smooth ? smooth(p) : `M${p.join('L')}`
          return (
            <g key={i}>
              {l.fill && <path d={`${d}L${p.at(-1)[0]} ${Y(0)}L${p[0][0]} ${Y(0)}Z`} fill={colour(l.c, i)} opacity=".18" />}
              <path d={d} fill="none" stroke={colour(l.c, i)} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={l.dash ? '6 5' : undefined} />
              {l.label && <T x={X(l.label[1])} y={Y(l.label[2])} a={l.label[3] ?? 'start'} b s={11} c={colour(l.c, i)} halo>{l.label[0]}</T>}
            </g>
          )
        })}
        {(b.dots ?? []).map(([x, y]) => <circle key={`${x},${y}`} cx={X(x)} cy={Y(y)} r="3.5" fill={C.main} />)}
        {(b.notes ?? []).map(([text, x, y, a]) => <T key={text} x={X(x)} y={Y(y)} a={a ?? 'middle'} s={10.5} halo>{text}</T>)}
        <T x={X(100)} y={b.cross ? Y(oy) + 14 : 210} a="end" s={11} c={C.soft}>{b.x}</T>
        {b.cross ? <T x={X(ox) + 8} y={Y(100)} a="start" s={11} c={C.soft}>{b.y}</T> : (
          <text transform={`translate(26 ${Y(50)}) rotate(-90)`} textAnchor="middle" fontSize="11" fill={C.soft}>{b.y}</text>
        )}
      </Svg>
    </Frame>
  )
}

const countTags = (node) =>
  Children.toArray(node).reduce((n, c) => n + (c.type === Tag ? 1 : 0) + (c.props?.children ? countTags(c.props.children) : 0), 0)

// Drawings whose plain labels are worth testing as well as their pointer lines.
const LABELLED = new Set([
  'heart', 'reflex', 'plant', 'vessels', 'lockkey', 'alveolus', 'carbonCycle', 'energyPyramid', 'states', 'electrolysis',
  'column', 'refraction', 'trig', 'solar', 'spectrum', 'stack', 'storm', 'glacier', 'relief',
  'rainforest', 'greenhouse',
])

export function Figure({ b }) {
  const [testing, setTesting] = useState(false)
  const fig = FIGURES[b.name]
  if (!fig) return null
  const [h, art] = fig
  const quiz = LABELLED.has(b.name) ? 'all' : countTags(art) >= 3 && 'tags'
  return (
    <Frame title={b.title} caption={testing ? 'Say each label out loud, then tap the question mark.' : b.caption}
      action={quiz && <Mini aria-pressed={testing} onClick={() => setTesting(!testing)}>{testing ? 'Show labels' : 'Hide labels'}</Mini>}>
      <LabelsHidden.Provider value={testing && quiz}>
        <Svg key={testing} h={h} role={testing ? 'group' : 'img'} label={testing ? `${b.title}, labels hidden` : `${b.title}. ${b.caption ?? ''}`}>{art}</Svg>
      </LabelsHidden.Provider>
    </Frame>
  )
}
