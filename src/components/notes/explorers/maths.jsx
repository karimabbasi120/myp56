/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react'
import { C, T, L, O, Svg } from '../kit'
import { Mini } from '../Interactive'
import { Slider, Controls, Facts, Says, num } from './parts'

// A square grid from -5 to 5 (or wider), clipped so curves can run off the edge.
export function Grid({ x: rx, y: ry, h = 260, step = 1, children }) {
  const X = (x) => ((x + rx) / (2 * rx)) * 320
  const Y = (y) => ((ry - y) / (2 * ry)) * (h - 10)
  const marks = (r) => Array.from({ length: Math.floor((2 * r) / step) + 1 }, (_, i) => -r + i * step)
  return (
    <svg x="20" y="5" width="320" height={h - 10} viewBox={`0 0 320 ${h - 10}`}>
      <rect width="320" height={h} fill={C.paper} />
      {marks(rx).map((v) => <L key={`x${v}`} d={`M${X(v)} 0V${h}`} c={v ? '#e9e2d2' : C.ink} w={v ? 1 : 1.5} />)}
      {marks(ry).map((v) => <L key={`y${v}`} d={`M0 ${Y(v)}H320`} c={v ? '#e9e2d2' : C.ink} w={v ? 1 : 1.5} />)}
      {children(X, Y)}
    </svg>
  )
}

export const term = (v, letter) => (v === 0 ? '' : `${v < 0 ? ' − ' : ' + '}${letter && Math.abs(v) === 1 ? '' : num(Math.abs(v), 1)}${letter}`)
const lineText = (m, c) => `y = ${m === 0 ? (c === 0 ? '0' : num(c, 1)) : `${m === 1 ? '' : m === -1 ? '−' : num(m, 1)}x${term(c, '')}`}`

function newTarget(m, c) {
  let t
  do t = [[-2, -1, -0.5, 0.5, 1, 2, 3][Math.floor(Math.random() * 7)], Math.floor(Math.random() * 7) - 3]
  while (t[0] === m && t[1] === c)
  return t
}

function Line() {
  const [m, setM] = useState(1)
  const [c, setC] = useState(0)
  const [goal, setGoal] = useState(() => newTarget(1, 0))
  const hit = m === goal[0] && c === goal[1]
  const d = (X, Y, a, b) => `M${X(-5)} ${Y(-5 * a + b)}L${X(5)} ${Y(5 * a + b)}`
  return (
    <>
      <Svg h={260} label={`The line ${lineText(m, c)} and a dashed target line`}>
        <Grid x={5} y={5}>
          {(X, Y) => (
            <>
              <L d={d(X, Y, ...goal)} c={C.red} w={2.5} dash="7 6" />
              <L d={d(X, Y, m, c)} c={C.main} w={3} />
              <O x={X(0)} y={Y(c)} r={5} f={C.main} />
            </>
          )}
        </Grid>
      </Svg>
      <Controls>
        <Slider label="Gradient, m" value={m} set={setM} min={-3} max={3} step={0.5} />
        <Slider label="Intercept, c" value={c} set={setC} min={-4} max={4} />
      </Controls>
      <Says>
        {hit ? <><strong>Matched.</strong> The dashed line was {lineText(...goal)}. </> : <>Your line is <strong>{lineText(m, c)}</strong>. Make it sit on the dashed line.</>}
      </Says>
      {hit && <Mini className="mt-3" onClick={() => setGoal(newTarget(m, c))}>Another line</Mini>}
    </>
  )
}

function Quadratic() {
  const [b, setB] = useState(-2)
  const [c, setC] = useState(-3)
  const disc = b * b - 4 * c
  const roots = disc < 0 ? [] : [(-b - Math.sqrt(disc)) / 2, (-b + Math.sqrt(disc)) / 2]
  const vx = -b / 2
  const vy = c - (b * b) / 4
  return (
    <>
      <Svg h={270} label={`Graph of y = x²${term(b, 'x')}${term(c, '')}`}>
        <Grid x={8} y={20} h={270} step={2}>
          {(X, Y) => (
            <>
              <L d={`M${Array.from({ length: 81 }, (_, i) => -8 + i * 0.2).map((x) => `${X(x)} ${Y(x * x + b * x + c)}`).join('L')}`} c={C.main} w={3} />
              <O x={X(vx)} y={Y(vy)} r={4.5} f={C.sun} c={C.ink} />
              {roots.map((r, i) => <O key={i} x={X(r)} y={Y(0)} r={5} f={C.red} />)}
            </>
          )}
        </Grid>
      </Svg>
      <Controls>
        <Slider label="b" value={b} set={setB} min={-6} max={6} />
        <Slider label="c" value={c} set={setC} min={-9} max={9} />
      </Controls>
      <Facts items={[
        ['Equation', `y = x²${term(b, 'x')}${term(c, '')}`],
        ['b² − 4ac', num(disc)],
        ['Roots (red)', disc < 0 ? 'none' : disc === 0 ? num(roots[0], 2) : roots.map((r) => num(r, 2)).join(' and ')],
        ['Turning point', `(${num(vx, 2)}, ${num(vy, 2)})`],
      ]} />
      <Says>
        {disc < 0 ? 'The discriminant is negative, so the curve never reaches the x-axis.'
          : disc === 0 ? 'The discriminant is zero, so the curve just touches the x-axis once.'
            : Number.isInteger(Math.sqrt(disc)) ? 'The discriminant is a square number, so this one factorises neatly.'
              : 'There are two roots, but the discriminant is not a square number. Use the formula.'}
      </Says>
    </>
  )
}

function Triangle() {
  const [a, setA] = useState(30)
  const [hyp, setHyp] = useState(10)
  const r = (a * Math.PI) / 180
  const [adj, opp] = [hyp * Math.cos(r), hyp * Math.sin(r)]
  const k = 21
  const [x, y] = [70 + adj * k, 238 - opp * k]
  return (
    <>
      <Svg h={262} label={`Right-angled triangle with angle ${a} degrees and hypotenuse ${hyp}`}>
        <L d={`M70 238H${x}V${y}Z`} f={C.pale} c={C.ink} w={2} />
        <L d={`M70 238L${x} ${y}`} c={C.main} w={3.5} />
        <L d={`M${x} 238V${y}`} c={C.red} w={3.5} />
        <L d={`M70 238H${x}`} c={C.blue} w={3.5} />
        <L d={`M${x - 9} 238v-9h9`} w={1.2} />
        <L d={`M94 238A24 24 0 0 0 ${70 + 24 * Math.cos(r)} ${238 - 24 * Math.sin(r)}`} w={1.4} />
        <T x={(70 + x) / 2 - 12} y={(238 + y) / 2 - 8} a="end" b c={C.main} s={12} halo>{`hyp ${hyp}`}</T>
        <T x={x + 7} y={(238 + y) / 2 + 4} a="start" b c={C.red} s={12}>{`opp ${num(opp, 1)}`}</T>
        <T x={(70 + x) / 2} y={255} b c={C.blue} s={12}>{`adj ${num(adj, 1)}`}</T>
      </Svg>
      <Controls>
        <Slider label="Angle" value={a} set={setA} min={10} max={80} show={`${a}°`} />
        <Slider label="Hypotenuse" value={hyp} set={setHyp} min={5} max={10} />
      </Controls>
      <Facts items={[[`sin ${a}° = opp ÷ hyp`, num(Math.sin(r), 3)], [`cos ${a}° = adj ÷ hyp`, num(Math.cos(r), 3)], [`tan ${a}° = opp ÷ adj`, num(Math.tan(r), 3)], ['opp² + adj²', num(hyp * hyp)]]} />
      <Says>Change only the hypotenuse. The sides grow but sin, cos and tan stay the same, because they are ratios.</Says>
    </>
  )
}

function Interest() {
  const [rate, setRate] = useState(5)
  const [years, setYears] = useState(20)
  const simple = (t) => 1000 * (1 + (rate / 100) * t)
  const comp = (t) => 1000 * (1 + rate / 100) ** t
  const top = comp(years)
  const X = (t) => 40 + (t / years) * 300
  const Y = (v) => 190 - ((v - 900) / (top - 900)) * 165
  const path = (f) => `M${Array.from({ length: 41 }, (_, i) => (i * years) / 40).map((t) => `${X(t)} ${Y(f(t))}`).join('L')}`
  return (
    <>
      <Svg h={215} label="Simple and compound interest over time">
        <L d="M40 15V190H345" />
        <L d={path(simple)} c={C.blue} w={2.6} />
        <L d={path(comp)} c={C.main} w={3} />
        <T x={50} y={26} a="start" b c={C.main} s={12}>compound</T>
        <T x={50} y={42} a="start" b c={C.blue} s={12}>simple</T>
        <T x={340} y={207} a="end" c={C.soft}>{`${years} years`}</T>
      </Svg>
      <Controls>
        <Slider label="Interest rate" value={rate} set={setRate} min={1} max={12} show={`${rate}%`} />
        <Slider label="Time" value={years} set={setYears} min={2} max={40} show={`${years} years`} />
      </Controls>
      <Facts items={[['Start', '1,000'], ['Simple', num(simple(years))], ['Compound', num(top)], ['Difference', num(top - simple(years))]]} />
      <Says>At {rate}% compound interest, money doubles in about {num(Math.log(2) / Math.log(1 + rate / 100), 1)} years. Simple interest takes {num(100 / rate, 1)}.</Says>
    </>
  )
}

function Dice() {
  const [counts, setCounts] = useState([0, 0, 0, 0, 0, 0])
  const total = counts.reduce((a, b) => a + b, 0)
  const top = Math.max(0.34, ...counts.map((c) => (total ? c / total : 0)))
  const Y = (p) => 170 - (p / top) * 145
  function roll(n) {
    const next = [...counts]
    for (let i = 0; i < n; i++) next[Math.floor(Math.random() * 6)]++
    setCounts(next)
  }
  const furthest = total ? Math.max(...counts.map((c) => Math.abs(c / total - 1 / 6))) : 0
  return (
    <>
      <Svg h={196} label={`Share of each number after ${total} rolls`}>
        <L d="M36 170H344" />
        {counts.map((c, i) => {
          const p = total ? c / total : 0
          return (
            <g key={i}>
              <rect x={46 + i * 50} y={Y(p)} width="38" height={170 - Y(p)} rx="2" fill={C.mid} />
              <T x={65 + i * 50} y={186} b s={12}>{String(i + 1)}</T>
              {total > 0 && <T x={65 + i * 50} y={Y(p) - 5} s={10.5}>{num(p, 2)}</T>}
            </g>
          )
        })}
        <L d={`M36 ${Y(1 / 6)}H344`} c={C.red} dash="5 4" />
        <T x={344} y={14} a="end" s={10.5} c={C.red}>dashed line: 1/6 = 0.17</T>
      </Svg>
      <div className="mt-3 flex flex-wrap gap-2">
        {[1, 10, 100, 1000].map((n) => <Mini key={n} onClick={() => roll(n)}>Roll {n}</Mini>)}
        <Mini onClick={() => setCounts([0, 0, 0, 0, 0, 0])}>Start again</Mini>
      </div>
      <Says>
        {total === 0 ? 'Predict first: after 10 rolls, will the bars be level?'
          : `${num(total)} ${total === 1 ? 'roll' : 'rolls'}. The bar furthest from 1/6 is out by ${num(furthest, 3)}. More rolls usually bring relative frequency closer to the true probability.`}
      </Says>
    </>
  )
}

function Outlier() {
  const [x, setX] = useState(9)
  const data = [4, 5, 5, 6, 7, 8, x]
  const mean = data.reduce((a, b) => a + b, 0) / 7
  const X = (v) => 20 + v * 7.8
  return (
    <>
      <Svg h={118} label={`Seven values. Mean ${num(mean, 1)}, median 6`}>
        <L d="M20 82H340" />
        {[0, 10, 20, 30, 40].map((v) => <T key={v} x={X(v)} y={98} s={10} c={C.soft}>{String(v)}</T>)}
        {data.map((v, i) => <O key={i} x={X(v)} y={i === 2 ? 64 : 75} r={5} f={i === 6 ? C.red : C.mid} />)}
        <L d={`M${X(6)} 82V46`} c={C.blue} w={2} />
        <T x={X(6)} y={40} b c={C.blue} s={11}>median</T>
        <L d={`M${X(mean)} 82V24`} c={C.main} w={2} />
        <T x={X(mean)} y={18} b c={C.main} s={11}>mean</T>
      </Svg>
      <div className="mt-3"><Slider label="Move the red value" value={x} set={setX} min={8} max={40} /></div>
      <Facts items={[['Mean', num(mean, 2)], ['Median', '6'], ['Range', num(x - 4)], ['Interquartile range', '3']]} />
      <Says>{x > 21 ? `One unusual value has pulled the mean up to ${num(mean, 1)}, higher than six of the seven values. The median has not moved.` : x > 12 ? 'The mean is starting to follow the red value. The median has not moved.' : 'The mean and the median are close, so either describes the data fairly.'}</Says>
    </>
  )
}

export const MATHS = { line: Line, quadratic: Quadratic, triangle: Triangle, interest: Interest, dice: Dice, outlier: Outlier }
