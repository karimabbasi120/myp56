import { C, T, A, L, R, O, Tag } from './kit'

const dots = (list, r, f) => list.map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill={f} stroke={C.paper} />)
const grid = (x, y, cols, rows, gap) => Array.from({ length: cols * rows }, (_, i) => [x + (i % cols) * gap, y + Math.floor(i / cols) * gap])
const shell = (cx, cy, r, n, f = C.blue, off = 0) => Array.from({ length: n }, (_, i) => { const t = off - Math.PI / 2 + (i * 2 * Math.PI) / n; return <circle key={i} cx={cx + r * Math.cos(t)} cy={cy + r * Math.sin(t)} r="4" fill={f} /> })
const bulb = (x, y) => <g><circle cx={x} cy={y} r="11" fill={C.paper} stroke={C.ink} strokeWidth="1.8" /><path d={`M${x - 7.7} ${y - 7.7}l15.400 15.400m0-15.400l-15.400 15.400`} stroke={C.ink} strokeWidth="1.600" /></g>
const cell = (x, y) => <g><rect x={x - 6} y={y - 12} width="12" height="24" fill={C.paper} /><path d={`M${x - 5} ${y - 12}v24`} stroke={C.ink} strokeWidth="1.800" /><path d={`M${x + 5} ${y - 6}v12`} stroke={C.ink} strokeWidth="4" /></g>

export const SCIENCE = {
  /* Physics */
  freebody: [190, <>
    <L d="M20 132H340" c={C.soft} w={2} /><R x={120} y={76} w={120} h={42} f={C.main} r={8} /><path d="M146 78L160 52H204L222 78Z" fill={C.mid} /><circle cx="148" cy="120" r="12" fill={C.ink} /><circle cx="214" cy="120" r="12" fill={C.ink} />
    <A d="M240 98L330 98" c={C.green} w={4} /><A d="M120 98L68 98" c={C.red} w={4} /><A d="M180 76L180 22" c={C.blue} w={4} /><A d="M180 118L180 172" c={C.purple} w={4} />
    <T x={288} y={88} b c={C.green}>thrust 500 N</T><T x={62} y={88} b c={C.red}>drag 300 N</T><T x={190} y={32} a="start" b c={C.blue}>normal force</T><T x={190} y={160} a="start" b c={C.purple}>weight</T><T x={350} y={184} a="end" s={11} b>Resultant: 200 N to the right</T>
  </>],
  moments: [140, <>
    <path d="M180 82L164 116H196Z" fill={C.main} /><R x={30} y={74} w={300} h={8} f={C.dark} r={2} />
    <R x={46} y={44} w={34} h={30} f={C.red} /><R x={226} y={34} w={44} h={40} f={C.blue} /><T x={63} y={63} c={C.paper} b>20 N</T><T x={248} y={58} c={C.paper} b>40 N</T>
    <A d="M176 98L64 98" both w={1.3} /><A d="M184 98L248 98" both w={1.3} /><T x={118} y={112} >2 m</T><T x={218} y={112}>1 m</T>
    <T x={180} y={134} b>20 × 2 = 40 × 1, so it balances</T><T x={180} y={24} s={10.5} c={C.soft}>anticlockwise moment = clockwise moment</T>
  </>],
  sankey: [170, <>
    <path d="M14 34H150H270V22L306 48 270 74V62H176Q150 62 150 62H14Z" fill={C.green} opacity=".9" />
    <path d="M14 62H150Q214 64 214 118H200L232 150 264 118H250Q250 62 270 62H14V108H130Q170 108 178 118H200Q196 62 150 62Z" fill="none" />
    <path d="M14 62H176Q250 62 250 118H266L224 156 182 118H198Q196 106 170 106H14Z" fill={C.red} opacity=".85" />
    <T x={20} y={64} a="start" b c={C.paper} s={12}>100 J electrical in</T><T x={236} y={52} b c={C.paper}>40 J light</T><T x={222} y={98} b c={C.paper} s={10.5}>60 J</T><T x={276} y={120} a="start" b c={C.red}>wasted heat</T><T x={90} y={140} s={10.5}>40 + 60 = 100.{'\n'}Efficiency = 40%</T>
  </>],
  states: [150, <>
    {[['Solid', 6], ['Liquid', 126], ['Gas', 246]].map(([t, x]) => <g key={t}><R x={x} y={20} w={108} h={90} f={C.pale} c={C.line} /><T x={x + 54} y={13} b>{t}</T></g>)}
    {dots(grid(22, 50, 6, 4, 15.5), 7.5, C.main)}
    {dots([[139, 98], [155, 101], [171, 97], [188, 101], [204, 98], [220, 101], [146, 84], [163, 86], [180, 83], [197, 86], [213, 85], [140, 70], [157, 71], [174, 69], [190, 71], [207, 70], [222, 72]], 7.5, C.blue)}
    {dots([[262, 40], [300, 34], [334, 52], [278, 76], [316, 88], [344, 96], [262, 100]], 7.5, C.red)}
    {[[262, 40, 12, 9], [316, 88, 12, -10], [278, 76, 14, -6]].map(([x, y, a, b]) => <A key={x} d={`M${x + 8} ${y + b / 2}L${x + 8 + a} ${y + b * 1.3}`} w={1.3} />)}
    <T x={60} y={126} s={10.5}>fixed pattern,{'\n'}vibrate in place</T><T x={180} y={126} s={10.5}>touching, random,{'\n'}slide past</T><T x={300} y={126} s={10.5}>far apart, fast,{'\n'}all directions</T>
  </>],
  circuits: [176, <>
    <T x={88} y={14} b>Series: one loop</T><T x={272} y={14} b>Parallel: branches</T>
    <L d="M20 40H156V120H20Z" w={1.8} />{bulb(66, 40)}{bulb(112, 40)}{cell(88, 120)}
    <L d="M204 34H340V130H204ZM204 78H340" w={1.8} />{bulb(272, 34)}{bulb(272, 78)}{cell(272, 130)}
    <T x={88} y={152} s={10.5}>same current everywhere,{'\n'}bulbs share the voltage</T><T x={272} y={158} s={10.5}>each bulb gets full voltage,{'\n'}current splits</T>
  </>],
  magnet: [172, <>
    {[26, 48, 70].map((h) => <g key={h}><L d={`M126 ${80 - 8}C${120 - h} ${80 - h * 1.35} ${240 + h} ${80 - h * 1.35} 234 72`} c={C.soft} /><L d={`M126 96C${120 - h} ${88 + h * 1.35} ${240 + h} ${88 + h * 1.35} 234 96`} c={C.soft} /></g>)}
    {[['M176 53L184 53', 0], ['M176 115L184 115', 1], ['M176 35L184 35', 2], ['M176 133L184 133', 3], ['M176 16L184 16', 4], ['M176 152L184 152', 5]].map(([d]) => <A key={d} d={d} c={C.soft} />)}
    <A d="M124 84L70 84" c={C.soft} /><A d="M290 84L238 84" c={C.soft} />
    <R x={122} y={68} w={58} h={32} f={C.red} r={2} /><R x={180} y={68} w={58} h={32} f={C.blue} r={2} /><T x={151} y={90} b s={16} c={C.paper}>N</T><T x={209} y={90} b s={16} c={C.paper}>S</T>
    <T x={36} y={80} s={10.5}>out of{'\n'}north</T><T x={324} y={80} s={10.5}>into{'\n'}south</T>
  </>],
  transformer: [160, <>
    <path d="M110 24H250V136H110ZM136 50V110H224V50Z" fillRule="evenodd" fill={C.grey} />
    {[0, 1, 2, 3].map((i) => <L key={i} d={`M106 ${58 + i * 14}H140`} c={C.orange} w={4} />)}{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <L key={i} d={`M220 ${53 + i * 7.4}H254`} c={C.orange} w={3} />)}
    <L d="M106 58H60M106 100H60M254 53H300M254 105H300" c={C.orange} w={2} />
    <T x={36} y={76} s={10.5}>input{'\n'}a.c. 12 V</T><T x={328} y={76} s={10.5}>output{'\n'}a.c. 24 V</T><T x={180} y={42} b s={10.5}>iron core</T><T x={90} y={150} s={10.5}>primary: 4 turns</T><T x={270} y={150} s={10.5}>secondary: 8 turns</T><T x={180} y={78} b s={9} c={C.main}>twice the turns,{'\n'}twice the p.d.</T>
  </>],
  waves: [226, <>
    <T x={8} y={14} a="start" b>Transverse (light, water)</T><L d="M20 70H340" c={C.line} w={1} dash="4 3" />
    <path d="M20 70C40 20 60 20 80 70S120 120 140 70S180 20 200 70S240 120 260 70S300 20 320 70" fill="none" stroke={C.main} strokeWidth="3" />
    <A d="M50 24L170 24" both c={C.red} w={1.4} /><T x={110} y={40} c={C.red} b>wavelength</T><A d="M230 70L230 105" both c={C.blue} w={1.4} /><T x={276} y={104} c={C.blue} b>amplitude</T><T x={332} y={44} s={10.5} a="end">peak</T><T x={110} y={122} s={10.5}>trough</T>
    <T x={8} y={146} a="start" b>Longitudinal (sound)</T>
    {[20, 24, 28, 32, 37, 45, 56, 68, 80, 91, 99, 104, 108, 112, 116, 121, 129, 140, 152, 164, 175, 183, 188, 192, 196, 200, 205, 213, 224, 236, 248, 259, 267, 272, 276, 280, 284, 289, 297, 308, 320].map((x) => <L key={x} d={`M${x} 158V196`} c={C.main} w={2} />)}
    <T x={110} y={210} s={10.5}>compression</T><T x={152} y={222} s={10.5}>rarefaction</T><A d="M280 212L336 212" /><T x={274} y={216} a="end" s={10.5}>energy</T>
  </>],
  refraction: [200, <>
    <T x={88} y={14} b>Reflection</T><T x={272} y={14} b>Refraction</T>
    <L d="M14 150H162" w={4} c={C.grey} /><L d="M88 34V150" dash="5 4" c={C.soft} /><A d="M28 54L86 148" c={C.red} w={2.6} /><A d="M90 148L148 54" c={C.red} w={2.6} /><T x={74} y={100} b>i</T><T x={102} y={100} b>r</T><T x={88} y={172} >i = r</T><T x={96} y={32} a="start" s={10} c={C.soft}>normal</T><T x={88} y={190} s={10.5} c={C.soft}>mirror</T>
    <R x={198} y={98} w={150} h={76} f={C.sky} r={0} /><L d="M272 34V172" dash="5 4" c={C.soft} /><A d="M216 40L271 97" c={C.red} w={2.6} /><A d="M272 98L298 168" c={C.red} w={2.6} /><T x={214} y={92} a="start" s={10.5}>air</T><T x={206} y={114} a="start" s={10.5}>glass</T><T x={272} y={190} s={10.5}>slows, bends to the normal</T>
  </>],
  spectrum: [142, <>
    {['#8d8d99', '#a4694f', '#cf4a3c', 'url(#rainbow)', '#7a4fa3', '#4d6d9a', '#33475b'].map((f, i) => <rect key={i} x={4 + i * 50.300} y="46" width="50.300" height="34" fill={f} />)}
    <defs><linearGradient id="rainbow">{['#d0342c', '#f08a24', '#f5d13d', '#49a35a', '#2e6fba', '#6b3fa0'].map((c, i) => <stop key={c} offset={i / 5} stopColor={c} />)}</linearGradient></defs>
    {['Radio', 'Micro-\nwaves', 'Infrared', 'Visible', 'Ultra-\nviolet', 'X-rays', 'Gamma'].map((t, i) => <T key={t} x={29 + i * 50.3} y={t.includes('\n') ? 26 : 36} s={10.5} b>{t}</T>)}
    {['TV, radio', 'phones', 'cooking', 'seeing', 'tanning', 'bones', 'cancer'].map((t, i) => <T key={t} x={29 + i * 50.3} y={94} s={9.5} c={C.soft}>{t}</T>)}
    <A d="M20 114L340 114" c={C.main} w={2.4} /><T x={8} y={134} a="start" s={10.5}>long wavelength, low energy</T><T x={352} y={134} a="end" s={10.5}>short wavelength, high energy</T>
  </>],
  penetration: [160, <>
    {[['α alpha', 40, C.red], ['β beta', 80, C.blue], ['γ gamma', 120, C.purple]].map(([t, y, c]) => <g key={t}><T x={8} y={y + 4} a="start" b c={c}>{t}</T></g>)}
    <R x={118} y={22} w={6} h={116} f={C.sand} r={1} /><R x={196} y={22} w={12} h={116} f={C.grey} r={1} /><R x={280} y={22} w={34} h={116} f="#6c7078" r={1} />
    <A d="M64 40L117 40" c={C.red} w={3} /><A d="M64 80L195 80" c={C.blue} w={3} /><A d="M64 120L350 120" c={C.purple} w={1.8} />
    <T x={121} y={154} s={10.5}>paper</T><T x={202} y={154} s={10.5}>aluminium (few mm)</T><T x={297} y={154} s={10.5}>thick lead</T><T x={338} y={108} s={9}>weakened</T>
  </>],
  solar: [142, <>
    <R x={0} y={0} w={360} h={142} f="#1d2233" r={6} /><circle cx="-14" cy="70" r="48" fill={C.sun} />
    {[['Mercury', 52, 3, '#b8a99a'], ['Venus', 82, 5.5, '#e6c07b'], ['Earth', 114, 6, '#4f9ad6'], ['Mars', 146, 4, '#cf5a3c'], ['Jupiter', 194, 20, '#d9a679'], ['Saturn', 248, 15, '#e5cf9a'], ['Uranus', 296, 10, '#9ed8dc'], ['Neptune', 334, 10, '#4668c5']].map(([t, x, r, f], i) => <g key={t}>{t === 'Saturn' && <ellipse cx={x} cy="70" rx="25" ry="5" fill="none" stroke="#cbb27a" strokeWidth="3" />}<circle cx={x} cy="70" r={r} fill={f} /><T x={x} y={i % 2 ? 108 : 40} s={10} c="#fff">{t}</T></g>)}
    <T x={98} y={130} s={10} c="#c9cede">small and rocky</T><T x={264} y={130} s={10} c="#c9cede">giants of gas and ice</T>
  </>],

  /* Chemistry */
  chromatography: [206, <>
    <path d="M60 60V176Q60 188 72 188H168Q180 188 180 176V60" fill="none" stroke={C.ink} strokeWidth="2" /><path d="M61 158H179V176Q179 187 168 187H72Q61 187 61 176Z" fill={C.sky} />
    <R x={88} y={20} w={64} h={148} f={C.paper} c={C.line} r={0} /><L d="M88 146H152" c={C.soft} w={1.2} /><L d="M88 42H152" c={C.blue} w={1.4} dash="4 3" />
    <circle cx="104" cy="98" r="5" fill={C.red} /><circle cx="120" cy="70" r="5" fill={C.blue} /><circle cx="136" cy="98" r="5" fill={C.red} /><circle cx="136" cy="70" r="5" fill={C.blue} />{[104, 120, 136].map((x) => <circle key={x} cx={x} cy="146" r="2.500" fill={C.soft} />)}
    <Tag x={200} y={40} to={[152, 42]}>solvent front</Tag><Tag x={200} y={148} to={[152, 146]}>start line in pencil</Tag><Tag x={200} y={174} to={[172, 172]}>solvent below the line</Tag>
    <A d="M30 146L30 98" both c={C.red} w={1.5} /><T x={26} y={126} a="end" s={10.5} b c={C.red}>a</T><A d="M44 146L44 42" both c={C.blue} w={1.5} /><T x={49} y={36} a="end" s={10.5} b c={C.blue}>b</T><T x={200} y={82} a="start" b>Rf of the red spot = a ÷ b</T><T x={200} y={98} a="start" s={10.5}>The mixture on the right{'\n'}contains red and blue.</T>
  </>],
  distil: [190, <>
    <path d="M58 60V88Q34 100 34 124A34 30 0 0 0 102 124Q102 100 78 88V60Z" fill={C.paper} stroke={C.ink} strokeWidth="1.800" /><path d="M36 118H100A34 30 0 0 1 36 118Z" fill={C.water} />
    <L d="M58 58H78V40H58Z" f={C.grey} /><L d="M78 74H112L250 122" w={8} c={C.line} /><path d="M132 76L236 112 230 130 126 94Z" fill={C.sky} stroke={C.ink} strokeWidth="1.400" />
    <path d="M250 134V172H290V134" fill="none" stroke={C.ink} strokeWidth="1.800" /><R x={251} y={156} w={38} h={15} f={C.water} r={0} /><path d="M254 126q-3 6 0 8q3-2 0-8" fill={C.blue} stroke={C.blue} />
    <path d="M56 182Q50 168 68 158Q86 168 80 182Z" fill={C.orange} />
    <Tag x={110} y={146} to={[90, 134]}>1. salt water boils</Tag><Tag x={92} y={48} to={[90, 72]}>2. steam rises</Tag><Tag x={214} y={76} to={[196, 98]}>3. cold water jacket{'\n'}turns steam to liquid</Tag><Tag x={300} y={160} to={[280, 164]}>4. pure{'\n'}water</Tag>
  </>],
  atom: [200, <>
    {[28, 52, 78].map((r) => <O key={r} x={104} y={100} r={r} f="none" c={C.line} w={1.6} />)}<circle cx="104" cy="100" r="15" fill={C.red} /><T x={104} y={104} c={C.paper} b>11+</T>
    {shell(104, 100, 28, 2)}{shell(104, 100, 52, 8, C.blue, 0.2)}{shell(104, 100, 78, 1)}
    <Tag x={206} y={34} to={[112, 23]}>1 electron in the outer shell{'\n'}(so it is in Group 1)</Tag><Tag x={206} y={84} to={[156, 100]}>second shell holds up to 8</Tag><Tag x={206} y={118} to={[132, 104]}>first shell holds up to 2</Tag><Tag x={206} y={150} to={[112, 110]}>nucleus: 11 protons,{'\n'}12 neutrons</Tag><T x={270} y={190} b c={C.main}>Sodium: 2, 8, 1</T>
  </>],
  bonds: [260, <>
    <T x={8} y={14} a="start" b>Ionic: sodium gives an electron to chlorine</T>
    <O x={70} y={70} r={36} f={C.pale} c={C.line} /><T x={70} y={75} b s={14}>Na</T><circle cx="106" cy="70" r="4.500" fill={C.red} /><A d="M112 58C140 36 170 36 196 54" c={C.red} w={2} />
    <O x={236} y={70} r={36} f={C.pale} c={C.line} /><T x={236} y={75} b s={14}>Cl</T>{shell(236, 70, 36, 8, C.blue, 0.4).slice(0, 7)}<T x={70} y={124} s={10.5}>loses 1: becomes Na⁺</T><T x={236} y={124} s={10.5}>gains 1: becomes Cl⁻</T><T x={322} y={66} s={10.5}>opposite{'\n'}charges{'\n'}attract</T>
    <T x={8} y={152} a="start" b>Covalent: two atoms share a pair</T>
    <O x={76} y={204} r={34} f={C.pale} c={C.line} /><O x={126} y={204} r={34} f={C.pale} c={C.line} o={0.85} /><T x={62} y={208} b>H</T><T x={140} y={208} b>H</T><circle cx="101" cy="197" r="4.500" fill={C.red} /><circle cx="101" cy="211" r="4.500" fill={C.blue} /><T x={101} y={254} s={10.5}>H₂: a shared pair</T>
    <T x={200} y={152} a="start" b>Metallic: a sea of electrons</T>{grid(222, 180, 5, 3, 25).map(([x, y]) => <g key={`${x},${y}`}><circle cx={x} cy={y} r="10" fill={C.orange} /><T x={x} y={y + 4} c={C.paper} b>+</T></g>)}{[[234, 193], [260, 190], [284, 194], [309, 192], [236, 218], [259, 216], [285, 219], [310, 217]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.800" fill={C.blue} />)}<T x={272} y={254} s={10.5}>electrons move, so it conducts</T>
  </>],
  carbon: [176, <>
    <T x={88} y={14} b>Diamond</T><T x={272} y={14} b>Graphite</T>
    {[[[88, 34], [88, 66]], [[88, 66], [52, 86]], [[88, 66], [124, 86]], [[88, 66], [96, 98]], [[52, 86], [32, 116]], [[52, 86], [66, 122]], [[124, 86], [110, 122]], [[124, 86], [146, 116]], [[96, 98], [66, 122]], [[96, 98], [110, 122]]].map(([a, b], i) => <L key={i} d={`M${a}L${b}`} w={2.4} c={C.soft} />)}
    {dots([[88, 34], [88, 66], [52, 86], [124, 86], [96, 98], [32, 116], [66, 122], [110, 122], [146, 116]], 7, C.ink)}
    {[38, 76, 114].map((y) => <g key={y}><path d={`M200 ${y + 8}L220 ${y - 4} 246 ${y + 8} 272 ${y - 4} 298 ${y + 8} 324 ${y - 4} 344 ${y + 8}`} fill="none" stroke={C.soft} strokeWidth="2.400" />{dots([[200, y + 8], [220, y - 4], [246, y + 8], [272, y - 4], [298, y + 8], [324, y - 4], [344, y + 8]], 5.5, C.ink)}</g>)}
    {[60, 98].map((y) => <L key={y} d={`M246 ${y - 14}V${y + 12}M298 ${y - 14}V${y + 12}`} dash="3 3" c={C.red} />)}
    <T x={88} y={148} s={10.5}>4 strong bonds each: very hard,{'\n'}does not conduct</T><T x={272} y={148} s={10.5}>3 bonds each, weak between layers:{'\n'}slippery, conducts</T>
  </>],
  ph: [112, <>
    {['#c62828', '#d84a2b', '#e8702a', '#f0962a', '#f5bd3d', '#e4d34a', '#b5cf52', '#4f9a54', '#3f8f7d', '#357f9c', '#2e6fba', '#3f56a8', '#523f9a', '#613394', '#6a2a86'].map((f, i) => <g key={f}><rect x={6 + i * 23.200} y="24" width="23.200" height="30" fill={f} /><T x={17.6 + i * 23.2} y={44} c="#fff" b s={11.500}>{i}</T></g>)}
    <T x={86} y={16} b c={C.red}>acids: H⁺ ions</T><T x={180} y={16} b c={C.green}>neutral</T><T x={284} y={16} b c={C.purple}>alkalis: OH⁻ ions</T>
    <T x={20} y={70} s={10}>HCl</T><T x={64} y={70} s={10}>lemon</T><T x={134} y={70} s={10}>coffee</T><T x={180} y={70} s={10}>water</T><T x={226} y={70} s={10}>baking soda</T><T x={296} y={70} s={10}>bleach</T><T x={340} y={70} s={10}>NaOH</T>
    <T x={180} y={98} b c={C.main}>acid + alkali → salt + water</T>
  </>],
  electrolysis: [204, <>
    <path d="M70 70V170Q70 182 82 182H238Q250 182 250 170V70" fill="none" stroke={C.ink} strokeWidth="2" /><path d="M71 92H249V170Q249 181 238 181H82Q71 181 71 170Z" fill={C.sky} />
    <R x={104} y={50} w={12} h={110} f="#55585f" r={1} /><R x={204} y={50} w={12} h={110} f="#55585f" r={1} /><L d="M110 50V24H152M210 50V24H168" w={2} />{cell(160, 24)}
    <T x={92} y={48} b s={15} c={C.blue}>−</T><T x={228} y={48} b s={15} c={C.red}>+</T>
    {[[150, 116], [146, 150]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r="10" fill={C.red} /><T x={x} y={y + 4} c={C.paper} b>+</T><A d={`M${x - 12} ${y}L${x - 28} ${y}`} w={1.6} /></g>)}{[[176, 132], [172, 166]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r="10" fill={C.blue} /><T x={x} y={y + 4} c={C.paper} b>−</T><A d={`M${x + 12} ${y}L${x + 28} ${y}`} w={1.6} /></g>)}
    <T x={34} y={104} s={10.5} b>cathode</T><T x={34} y={118} s={10.5}>metal or{'\n'}hydrogen{'\n'}forms</T><T x={304} y={104} s={10.5} b>anode</T><T x={304} y={118} s={10.5}>non-metal{'\n'}forms</T><T x={160} y={200} s={10.5}>opposite charges attract</T>
  </>],
  column: [226, <>
    <path d="M130 24Q130 12 150 12H190Q210 12 210 24V204H130Z" fill={C.pale} stroke={C.ink} strokeWidth="1.800" />
    {[['Gases', 'cooking', 30], ['Petrol', 'cars', 58], ['Kerosene', 'aircraft', 86], ['Diesel', 'lorries', 114], ['Fuel oil', 'ships', 142], ['Bitumen', 'roads', 196]].map(([t, u, y], i) => <g key={t}>{i < 5 && <L d={`M136 ${y + 8}H186`} c={C.soft} />}<A d={`M210 ${y}L238 ${y}`} c={C.main} /><T x={244} y={y + 4} a="start" b>{t}</T><T x={302} y={y + 4} a="start" s={10.5} c={C.soft}>{u}</T></g>)}
    <A d="M60 176L128 176" c={C.red} w={3} /><T x={58} y={152} s={10.5}>hot crude oil{'\n'}about 350 °C</T><A d="M172 186L172 150" c={C.red} /><A d="M172 126L172 98" c={C.orange} />
    <T x={64} y={34} s={10.5} b c={C.blue}>cooler</T><T x={64} y={50} s={10.5}>short chains:{'\n'}low boiling point</T><T x={64} y={216} s={10.5}>long chains stay low</T>
  </>],
  polymer: [122, <>
    {[36, 96, 156].map((x) => <g key={x}><circle cx={x - 9} cy="36" r="10" fill={C.main} /><circle cx={x + 9} cy="36" r="10" fill={C.main} /><path d={`M${x - 5} 33h10m-10 6h10`} stroke={C.paper} strokeWidth="2" /></g>)}<T x={96} y={14} b>many ethene molecules</T><T x={210} y={36} a="start" s={10.5}>each has a double bond{'\n'}between two carbons</T>
    <A d="M96 54L96 74" w={2.4} c={C.red} /><T x={106} y={69} a="start" s={10.5}>double bonds open and join up</T>
    <L d="M20 94H340" w={3} c={C.soft} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={32 + i * 27} cy="94" r="10" fill={C.main} />)}<T x={180} y={120} b>poly(ethene): one long chain</T>
  </>],
  collision: [140, <>
    {[['Low concentration', 0, [[30, 50], [120, 44], [66, 92]], [[88, 66], [142, 94]]], ['High concentration', 184, [[24, 44], [60, 40], [98, 48], [140, 42], [36, 84], [80, 80], [120, 96]], [[44, 62], [116, 70], [150, 74], [62, 100], [92, 104]]]].map(([t, x, a, b]) => <g key={t} transform={`translate(${x} 0)`}><R x={4} y={22} w={168} h={94} f={C.pale} c={C.line} /><T x={88} y={14} b>{t}</T>{dots(a, 8, C.red)}{dots(b, 8, C.blue)}</g>)}
    <T x={88} y={132} s={10.5}>few collisions, slow</T><T x={272} y={132} s={10.5}>more collisions each second, fast</T>
  </>],
  air: [116, <>
    <rect x="6" y="26" width="271" height="38" fill={C.blue} /><rect x="277" y="26" width="72" height="38" fill={C.red} /><rect x="349" y="26" width="5" height="38" fill={C.purple} />
    <T x={140} y={50} c="#fff" b s={13}>nitrogen 78%</T><T x={313} y={50} c="#fff" b s={12}>oxygen 21%</T><Tag x={336} y={86} a="end" to={[351, 62]}>about 1% argon and others</Tag><T x={8} y={16} a="start" b>Dry air today</T><T x={180} y={108} s={10.5}>Carbon dioxide is only about 0.04%, but it has a big effect on temperature.</T>
  </>],

  /* Biology */
  cellsPair: [226, <>
    <T x={82} y={14} b>Animal cell</T><T x={272} y={14} b>Plant cell</T>
    <O x={82} y={104} r={64} ry={58} f="#fbe3d6" c={C.red} w={2.5} /><O x={78} y={96} r={20} f={C.purple} /><O x={78} y={96} r={7} f="#54327a" />{[[116, 126, 20], [46, 134, -20], [112, 78, 40]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx="11" ry="6" fill={C.orange} transform={`rotate(${r} ${x} ${y})`} />)}{[[60, 64], [100, 58], [40, 100], [90, 146], [128, 100]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.800" fill={C.ink} />)}
    <rect x="196" y="36" width="152" height="136" rx="6" fill="#e3f0d3" stroke={C.green} strokeWidth="6" /><rect x="202" y="42" width="140" height="124" rx="4" fill="none" stroke={C.red} strokeWidth="1.500" /><rect x="236" y="66" width="74" height="70" rx="16" fill={C.sky} stroke={C.blue} /><O x={218} y={150} r={11} f={C.purple} />{[[218, 60], [290, 54], [328, 82], [326, 128], [264, 152]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="11" ry="6" fill={C.green} />)}<ellipse cx="300" cy="152" rx="10" ry="5.500" fill={C.orange} /><T x={273} y={104} s={10}>vacuole</T>
    <Tag x={164} y={42} a="middle" to={[122, 58]}>membrane</Tag><Tag x={166} y={100} a="middle" to={[98, 98]}>nucleus</Tag><Tag x={158} y={150} a="middle" to={[122, 130]} s={9.5}>mitochondria</Tag>
    <T x={82} y={184} s={10.5}>no wall, no chloroplasts,{'\n'}irregular shape</T><T x={272} y={190} s={10.5}>extra: cell wall (thick green line),{'\n'}chloroplasts, large vacuole</T>
  </>],
  osmosis: [180, <>
    <R x={10} y={24} w={340} h={112} f={C.sky} c={C.line} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x="177" y={26 + i * 14} width="6" height="8" fill={C.ink} />)}
    {dots([[30, 44], [56, 38], [84, 50], [112, 40], [142, 48], [40, 74], [70, 80], [100, 72], [130, 84], [154, 76], [30, 108], [62, 114], [92, 104], [122, 118], [150, 108]], 4.5, C.blue)}{dots([[214, 44], [262, 60], [310, 42], [236, 96], [292, 104], [336, 88]], 4.5, C.blue)}{dots([[236, 60], [288, 78], [326, 116], [214, 118], [262, 116], [338, 62], [78, 60]], 9, C.orange)}
    <A d="M150 90L212 90" c={C.red} w={3.4} /><T x={92} y={16} b>lots of water</T><T x={268} y={16} b>less water, more sugar</T><circle cx="40" cy="156" r="4.500" fill={C.blue} /><T x={50} y={160} a="start" s={10.5}>water</T><circle cx="98" cy="156" r="8" fill={C.orange} /><T x={111} y={160} a="start" s={10.5}>sugar (too big to cross)</T><T x={350} y={160} a="end" s={10.5} b c={C.red}>water moves by osmosis</T>
  </>],
  lockkey: [140, <>
    {[0, 122, 244].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d="M10 70Q10 112 56 112T102 70Q102 54 84 54H76L66 74H46L36 54H28Q10 54 10 70Z" fill={C.main} />{i === 0 && <path d="M34 14H78L67 36H45Z" fill={C.orange} />}{i === 1 && <path d="M34 52H78L67 74H45Z" fill={C.orange} />}{i === 2 && <><path d="M22 14H42L50 36H33Z" fill={C.orange} /><path d="M66 14H88L77 36H61Z" fill={C.orange} /></>}</g>)}
    <A d="M106 60L124 60" /><A d="M228 60L246 60" /><T x={56} y={96} c={C.paper} b>enzyme</T><T x={56} y={48} s={10}>substrate</T><T x={178} y={42} s={10.5}>fits the active site</T><T x={300} y={48} s={10.5}>products leave</T><T x={180} y={132} s={10.5}>The enzyme is not used up, so it goes again.</T>
  </>],
  alveolus: [186, <>
    <path d="M150 0V36M176 0V36" stroke={C.pink} strokeWidth="5" /><path d="M150 34Q96 50 100 100T163 154T226 100Q230 50 176 34" fill="#fff" stroke={C.pink} strokeWidth="5" />
    <path d="M60 60Q70 176 163 178T268 60" fill="none" stroke={C.blue} strokeWidth="15" /><path d="M163 178Q258 176 268 60" fill="none" stroke={C.red} strokeWidth="15" />
    <A d="M176 120L212 152" c={C.red} w={2.8} /><A d="M112 152L142 118" c={C.blue} w={2.8} /><T x={186} y={110} b c={C.red}>O₂</T><T x={134} y={108} b c={C.blue}>CO₂</T><T x={163} y={66} s={10.5}>air in the{'\n'}alveolus</T>
    <T x={30} y={48} s={10.5} >blood{'\n'}low in O₂</T><T x={300} y={48} s={10.5}>blood{'\n'}full of O₂</T><Tag x={284} y={120} to={[226, 116]}>wall one{'\n'}cell thick</Tag>
  </>],
  heart: [226, <>
    <path d="M96 46H264Q280 46 280 70V120Q280 170 180 208Q80 170 80 120V70Q80 46 96 46Z" fill="#f6d9d6" stroke={C.ink} strokeWidth="1.800" /><path d="M176 46H184V200H176Z" fill={C.red} opacity=".7" />
    <path d="M92 58H170V96H92Z" fill="#7fa8dc" /><path d="M92 108H170V188Q100 162 92 124Z" fill={C.blue} /><path d="M190 58H268V96H190Z" fill="#e58f86" /><path d="M190 108H256V124Q250 158 190 184Z" fill={C.red} />
    <L d="M112 102H150M208 102H246" w={3} c={C.paper} />
    <T x={121} y={74} b s={10.5}>right{'\n'}atrium</T><T x={130} y={136} b s={9.5} c="#fff">right{'\n'}ventricle</T><T x={240} y={74} b s={10.5}>left{'\n'}atrium</T><T x={225} y={136} b s={9.5} c="#fff">left{'\n'}ventricle</T>
    <A d="M30 76L88 76" c={C.blue} w={3} /><T x={32} y={56} s={10.5}>from{'\n'}the body</T><A d="M156 116L156 18" c={C.blue} w={3} /><T x={146} y={18} a="end" s={10.5}>to the lungs</T><A d="M330 76L272 76" c={C.red} w={3} /><T x={326} y={56} s={10.5}>from{'\n'}the lungs</T><A d="M204 116L204 18" c={C.red} w={3} /><T x={214} y={18} a="start" s={10.5}>to the body</T><Tag x={288} y={160} to={[256, 146]}>thicker wall:{'\n'}pumps further</Tag><T x={180} y={223} s={10} c={C.soft}>Left and right are as if it were your own heart.</T>
  </>],
  vessels: [134, <>
    <circle cx="66" cy="56" r="38" fill={C.red} /><circle cx="66" cy="56" r="17" fill={C.paper} /><path d="M142 56Q142 24 184 24T226 56T184 90T142 56Z" fill={C.blue} /><path d="M150 56Q150 34 184 34T218 56T184 80T150 56Z" fill={C.paper} /><path d="M184 34v14m0 32v-14" stroke={C.blue} strokeWidth="2" /><circle cx="302" cy="56" r="12" fill={C.purple} /><circle cx="302" cy="56" r="9" fill={C.paper} />
    <T x={66} y={12} b>Artery</T><T x={184} y={12} b>Vein</T><T x={302} y={12} b>Capillary</T><T x={66} y={110} s={10.5}>thick wall, narrow:{'\n'}high pressure</T><T x={184} y={110} s={10.5}>thin wall, wide:{'\n'}valves stop backflow</T><T x={302} y={110} s={10.5}>one cell thick:{'\n'}exchange happens</T>
  </>],
  plant: [240, <>
    <R x={0} y={166} w={360} h={74} f={C.dark} r={0} /><R x={174} y={56} w={12} h={114} f={C.green} r={2} /><path d="M180 90Q120 50 80 74Q112 106 180 100ZM180 76Q240 34 284 54Q254 92 180 90Z" fill={C.leaf} stroke={C.green} strokeWidth="1.500" /><circle cx="180" cy="46" r="15" fill={C.sun} />
    <path d="M180 168V222M180 184L144 212M180 184L218 214M180 200L158 230M180 200L204 232" stroke={C.sand} strokeWidth="4" fill="none" strokeLinecap="round" />
    <A d="M176 210L176 78" c={C.blue} w={2.6} /><A d="M185 84L185 206" c={C.red} w={2.6} /><A d="M90 66L70 38" c={C.blue} dash="4 3" /><A d="M110 60L98 30" c={C.blue} dash="4 3" />
    <T x={52} y={12} s={10.5}>water evaporates{'\n'}(transpiration)</T><T x={82} y={130} b c={C.blue}>xylem</T><T x={82} y={144} s={10.5}>water and minerals, up</T><T x={278} y={118} b c={C.red}>phloem</T><T x={278} y={132} s={10.5}>sugars, up and down</T><T x={76} y={206} c={C.paper} s={10.5}>roots take in water</T><T x={290} y={30} s={10.5}>leaves make sugar</T>
  </>],
  leaf: [196, <>
    <rect x="20" y="26" width="200" height="6" fill="#c8dd9a" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={20 + i * 33.300} y="33" width="32" height="13" fill="#e9f2d2" stroke={C.green} />)}{Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={20 + i * 20} y="47" width="19" height="46" rx="4" fill={C.leaf} stroke={C.green} />{[56, 68, 80].map((y) => <ellipse key={y} cx={29.500 + i * 20} cy={y} rx="5" ry="3" fill="#2f7d3b" />)}</g>)}
    {[[36, 108], [66, 118], [94, 106], [126, 120], [156, 108], [188, 120], [44, 134], [82, 138], [150, 138], [200, 138]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill={C.leaf} stroke={C.green} />)}<rect x="20" y="152" width="86" height="12" fill="#e9f2d2" stroke={C.green} /><rect x="134" y="152" width="86" height="12" fill="#e9f2d2" stroke={C.green} /><ellipse cx="110" cy="158" rx="6" ry="8" fill={C.green} /><ellipse cx="130" cy="158" rx="6" ry="8" fill={C.green} />
    <A d="M116 188L119 142" c={C.blue} w={2.2} /><T x={106} y={190} a="end" s={10.5} b c={C.blue}>CO₂ in</T><A d="M126 142L140 186" c={C.red} w={2.2} /><T x={150} y={190} a="start" s={10.5} b c={C.red}>O₂ out</T><A d="M60 4L70 24" c={C.sun} w={3} /><A d="M140 4L150 24" c={C.sun} w={3} />
    <Tag x={236} y={34} to={[216, 29]}>waxy cuticle:{'\n'}keeps water in</Tag><Tag x={236} y={72} to={[212, 68]}>palisade cells: packed{'\n'}with chloroplasts</Tag><Tag x={236} y={122} to={[206, 126]}>spongy layer: air{'\n'}spaces for gases</Tag><Tag x={236} y={164} to={[136, 158]}>stoma opens and closes</Tag>
  </>],
  reflex: [196, <>
    <R x={258} y={34} w={84} h={122} f={C.sand} r={30} /><T x={300} y={26} b>spinal cord</T><path d="M20 164Q8 150 22 148L70 138V170L22 174Q12 172 20 164Z" fill={C.pink} /><path d="M26 186Q18 170 30 160Q42 172 36 186Z" fill={C.orange} />
    <L d="M44 150C90 60 200 56 284 72" c={C.blue} w={3} /><circle cx="160" cy="58" r="8" fill={C.blue} /><L d="M288 74C308 84 308 104 288 116" c={C.purple} w={3} /><A d="M284 118C200 130 150 122 96 142" c={C.red} w={3} />
    <circle cx="44" cy="150" r="4.500" fill={C.ink} /><T x={56} y={190} a="start" s={10.5}>1. receptor feels heat</T><T x={118} y={36} s={10.5} b c={C.blue}>2. sensory neurone</T><T x={326} y={98} s={10.5} b c={C.purple}>3. relay</T><T x={186} y={150} s={10.5} b c={C.red}>4. motor neurone</T><T x={34} y={88} s={10.5}>5. muscle{'\n'}pulls hand{'\n'}away</T>
  </>],
  punnett: [186, <>
    <T x={104} y={14} b>One parent: Bb</T>{['B', 'b'].map((t, i) => <T key={t} x={76 + i * 62} y={40} b s={16} c={C.main}>{t}</T>)}{['B', 'b'].map((t, i) => <T key={t} x={30} y={80 + i * 56} b s={16} c={C.main}>{t}</T>)}
    {[['BB', 46, 50], ['Bb', 108, 50], ['Bb', 46, 106], ['bb', 108, 106]].map(([t, x, y], i) => <g key={i}><rect x={x} y={y} width="60" height="54" fill={t === 'bb' ? C.sky : '#ead2bd'} stroke={C.paper} strokeWidth="2" /><T x={x + 30} y={y + 32} b s={16}>{t}</T></g>)}
    <T x={104} y={178} s={10.5} c={C.soft}>other parent down the side: Bb</T><R x={196} y={56} w={14} h={14} f="#ead2bd" r={2} /><T x={216} y={67} a="start">3 in 4 have brown eyes{'\n'}(BB or Bb)</T><R x={196} y={106} w={14} h={14} f={C.sky} r={2} /><T x={216} y={117} a="start">1 in 4 has blue eyes{'\n'}(bb)</T>
  </>],
  division: [226, <>
    <T x={84} y={14} b>Mitosis: growth, repair</T><T x={270} y={14} b>Meiosis: sex cells</T>
    {[[84, 44, '46'], [48, 116, '46'], [120, 116, '46']].map(([x, y, t]) => <g key={`${x}`}><circle cx={x} cy={y} r="24" fill={C.tint} stroke={C.main} strokeWidth="2" /><T x={x} y={y + 5} b s={14}>{t}</T></g>)}<A d="M74 70L58 90" /><A d="M94 70L110 90" /><T x={84} y={164} s={10.5}>2 identical cells,{'\n'}full set of chromosomes</T>
    <circle cx="270" cy="44" r="24" fill={C.tint} stroke={C.main} strokeWidth="2" /><T x={270} y={49} b s={14}>46</T>{[232, 308].map((x) => <circle key={x} cx={x} cy="106" r="18" fill={C.tint} stroke={C.main} strokeWidth="2" />)}<A d="M260 70L244 88" /><A d="M280 70L296 88" />{[212, 250, 290, 330].map((x) => <g key={x}><circle cx={x} cy="162" r="16" fill="#f6d9a8" stroke={C.orange} strokeWidth="2" /><T x={x} y={167} b s={12}>23</T></g>)}<A d="M226 124L216 144" /><A d="M238 124L246 144" /><A d="M302 124L294 144" /><A d="M314 124L326 144" /><T x={270} y={196} s={10.5}>4 different cells,{'\n'}half the chromosomes</T>
  </>],
  energyPyramid: [176, <>
    {[['Fox: 10 kJ', 70, 20, C.red], ['Rabbits: 100 kJ', 130, 58, C.orange], ['Grass: 1000 kJ', 230, 96, C.green]].map(([t, w, y, f]) => <g key={t}><rect x={150 - w / 2} y={y} width={w} height="34" fill={f} rx="3" /><T x={150} y={y + 21} c="#fff" b s={11.500}>{t.length > 12 && w < 100 ? t : t}</T></g>)}
    <A d="M270 104L216 78" w={2} /><A d="M222 66L190 40" w={2} /><T x={286} y={86} a="start" b c={C.main}>only 10%</T><T x={286} y={100} a="start" s={10.5}>passes up</T><T x={180} y={150} s={10.5}>The other 90% is lost: heat from respiration, movement,{'\n'}waste, and parts that are not eaten.</T>
  </>],
  gm: [150, <>
    <L d="M14 40H92" c={C.blue} w={6} /><L d="M40 40H66" c={C.red} w={6} /><T x={53} y={22} s={10.5} b>human DNA</T><T x={53} y={62} s={10.5}>cut out the{'\n'}insulin gene</T><A d="M100 40L118 40" />
    <circle cx="150" cy="40" r="20" fill="none" stroke={C.green} strokeWidth="6" /><path d="M137 25A20 20 0 0 1 163 25" fill="none" stroke={C.red} strokeWidth="6" /><T x={150} y={78} s={10.5}>join it into{'\n'}a plasmid</T><A d="M178 40L196 40" />
    <rect x="202" y="24" width="60" height="32" rx="16" fill={C.leaf} stroke={C.green} strokeWidth="2" /><circle cx="232" cy="40" r="9" fill="none" stroke={C.red} strokeWidth="3" /><T x={232} y={78} s={10.5}>put it into{'\n'}a bacterium</T><A d="M268 40L286 40" />
    {[[304, 28], [330, 28], [304, 46], [330, 46]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 11} y={y - 6} width="22" height="12" rx="6" fill={C.leaf} stroke={C.green} />)}<T x={318} y={78} s={10.5}>they multiply{'\n'}in a fermenter</T><T x={180} y={126} b c={C.main}>The bacteria make human insulin, which is purified.</T>
  </>],
  carbonCycle: [226, <>
    <R x={0} y={0} w={360} h={160} f={C.sky} r={0} /><R x={0} y={160} w={360} h={66} f={C.dark} r={0} /><R x={118} y={10} w={124} h={26} f={C.paper} r={13} /><T x={180} y={27} b>CO₂ in the air</T>
    <R x={42} y={112} w={8} h={50} f={C.dark} r={0} /><circle cx="46" cy="98" r="24" fill={C.green} /><g fill={C.orange}><ellipse cx="180" cy="142" rx="24" ry="12" /><circle cx="206" cy="132" r="9" /><rect x="164" y="148" width="4" height="14" /><rect x="190" y="148" width="4" height="14" /></g><R x={278} y={112} w={54} h={50} f={C.grey} r={1} /><R x={314} y={84} w={10} h={30} f={C.grey} r={0} />{[[322, 72], [330, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#8b9096" />)}
    <A d="M118 30C84 36 66 50 56 70" c={C.green} w={2.8} /><T x={8} y={24} a="start" s={10.5} b c={C.green}>photosynthesis</T><A d="M178 126L178 40" c={C.red} w={2.6} /><T x={186} y={92} a="start" s={10.5} b c={C.red}>respiration</T><A d="M306 60C290 40 270 30 246 26" c={C.red} w={2.6} /><T x={312} y={36} s={10.5} b c={C.red}>combustion</T><A d="M74 132L148 142" w={2} /><T x={110} y={128} s={10.5}>eaten</T>
    <T x={110} y={186} c={C.paper} s={10.5}>dead things: decomposers respire</T><T x={298} y={186} c={C.paper} s={10.5}>fossil fuels{'\n'}(millions of years)</T><A d="M232 184L254 184" c={C.paper} /><A d="M134 174C150 150 146 90 158 40" c={C.red} dash="5 4" />
  </>],
  dna: [132, <>
    {Array.from({ length: 15 }, (_, i) => { const x = 18 + i * 14; const s = Math.sin(i * 0.62) * 30; const pair = i % 2 ? [C.red, C.blue] : [C.green, C.orange]; return Math.abs(s) > 5 && <g key={i} strokeWidth="4"><path d={`M${x} ${58 - s}V58`} stroke={pair[0]} /><path d={`M${x} 58V${58 + s}`} stroke={pair[1]} /></g> })}
    {[1, -1].map((k) => <path key={k} d={`M${Array.from({ length: 57 }, (_, i) => `${18 + i * 3.5} ${58 - k * Math.sin(i * 0.155) * 30}`).join('L')}`} fill="none" stroke={C.ink} strokeWidth="3" />)}
    <T x={116} y={110} b>two strands twisted: a double helix</T><T x={238} y={34} a="start" b>Base pairs</T><T x={238} y={52} a="start">A always with T</T><T x={238} y={68} a="start">C always with G</T><T x={238} y={90} a="start" s={10.5}>A gene is a length{'\n'}of DNA that codes{'\n'}for a protein.</T>
  </>],
}
