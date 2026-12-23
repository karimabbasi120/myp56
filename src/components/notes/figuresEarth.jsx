import { C, T, A, L, R, O, Tag } from './kit'

const cloud = (x, y, s = 1, f = '#cfd6dc') => (
  <g key={`${x}-${y}`} fill={f}><ellipse cx={x} cy={y} rx={22 * s} ry={10 * s} /><circle cx={x - 8 * s} cy={y - 7 * s} r={9 * s} /><circle cx={x + 7 * s} cy={y - 9 * s} r={11 * s} /></g>
)
const rain = (x, y, n = 5) => Array.from({ length: n }, (_, i) => <path key={i} d={`M${x + i * 8} ${y}l-4 13`} stroke={C.blue} strokeWidth="1.6" strokeLinecap="round" />)
const sea = (y, h, x = 0, w = 360) => <rect x={x} y={y} width={w} height={h} fill={C.water} />

const pyramid = (cx, rows, colour) => rows.map((w, i) => (
  <g key={i}><rect x={cx - w} y={40 + i * 15} width={w - 1} height="13" fill={C.blue} opacity=".8" /><rect x={cx + 1} y={40 + i * 15} width={w - 1} height="13" fill={colour} opacity=".85" /></g>
))

export const EARTH = {
  boundaries: [330, <>
    <T x={8} y={14} a="start" b>Destructive: plates meet</T>
    {sea(40, 18, 0, 190)}
    <path d="M0 58H170L250 105 240 118 158 78H0Z" fill={C.dark} />
    <path d="M178 58 215 50 240 22 262 50 360 50V84H226Z" fill={C.rock} />
    <path d="M233 100C236 80 238 60 240 24" stroke={C.red} strokeWidth="5" fill="none" strokeLinecap="round" />
    <A d="M20 68L70 68" c={C.paper} w={2.5} /><A d="M345 68L295 68" c={C.paper} w={2.5} />
    <T x={85} y={95} s={10.5}>oceanic plate sinks</T><T x={312} y={42} s={10.5}>continental plate</T><Tag x={262} y={26} to={[244, 24]}>volcano</Tag>
    <T x={8} y={136} a="start" b>Constructive: plates move apart</T>
    {sea(156, 20)}
    <path d="M0 176H140L172 164 172 206H0ZM360 176H220L188 164 188 206H360Z" fill={C.dark} />
    <path d="M172 164 180 158 188 164V214H172Z" fill={C.red} />
    <A d="M80 192L30 192" c={C.paper} w={2.5} /><A d="M280 192L330 192" c={C.paper} w={2.5} />
    <Tag x={196} y={228} to={[182, 208]}>magma makes new crust</Tag>
    <T x={8} y={250} a="start" b>Conservative: plates slide past</T>
    <path d="M60 262H300L280 284H80Z" fill={C.leaf} /><path d="M80 288H280L260 312H100Z" fill={C.rock} />
    <A d="M150 274L215 274" w={2.5} /><A d="M210 300L145 300" w={2.5} />
    <T x={326} y={290} s={10.5}>friction,{'\n'}then a jolt</T>
  </>],
  quake: [170, <>
    <R x={0} y={62} w={360} h={108} f={C.rock} r={0} /><R x={0} y={56} w={360} h={8} f={C.green} r={0} />
    <L d="M250 56L150 170" c={C.dark} w={3} />
    {[18, 34, 50].map((r) => <O key={r} x={198} y={116} r={r} f="none" c={C.red} />)}
    <circle cx="198" cy="116" r="5" fill={C.red} /><L d="M198 116L198 56" dash="4 3" /><circle cx="198" cy="56" r="4" fill={C.ink} />
    <R x={70} y={34} w={16} h={22} f={C.grey} r={1} /><R x={92} y={22} w={16} h={34} f={C.grey} r={1} /><R x={270} y={40} w={18} h={16} f={C.grey} r={1} />
    <Tag x={215} y={38} to={[198, 54]}>epicentre (on the surface)</Tag><Tag x={262} y={122} to={[204, 116]}>focus</Tag><Tag x={98} y={150} a="end" to={[162, 156]}>fault line</Tag><T x={300} y={150} s={10.5} >seismic waves{'\n'}spread out</T>
  </>],
  storm: [220, <>
    <R x={0} y={0} w={360} h={176} f={C.sky} r={0} />{sea(176, 44)}
    {[[60, 60, 1.5], [110, 48, 1.8], [250, 48, 1.8], [300, 60, 1.5], [138, 84, 1.2], [222, 84, 1.2], [140, 116, 1], [220, 116, 1]].map(([x, y, s]) => cloud(x, y, s, '#aeb8c1'))}
    {rain(110, 134)}{rain(222, 134)}{rain(62, 90, 4)}{rain(276, 90, 4)}
    <R x={168} y={24} w={24} h={150} f={C.sky} r={0} />
    <A d="M180 44L180 110" c={C.blue} w={2.4} />
    <A d="M20 166C70 168 120 166 146 156L152 100" c={C.red} w={2.6} /><A d="M340 166C290 168 240 166 214 156L208 100" c={C.red} w={2.6} />
    <A d="M150 22L60 22" w={2} /><A d="M210 22L300 22" w={2} />
    <T x={180} y={140} b s={11} halo>eye:{'\n'}calm</T><T x={62} y={160} s={10.5} halo>warm, wet air</T><T x={300} y={160} s={10.5} halo>warm, wet air</T>
    <T x={180} y={200} c={C.paper} b>ocean above 26.5 °C gives the energy</T><T x={180} y={14} s={10.5}>air spreads out and cools</T>
  </>],
  waterfall: [250, <>
    <R x={0} y={0} w={360} h={250} f={C.sky} r={0} />
    <path d="M0 70H170V96H0Z" fill={C.dark} /><path d="M0 96H138Q120 140 140 196H0Z" fill={C.sand} />
    <path d="M0 196H140Q170 232 210 214L360 214V250H0Z" fill={C.dark} />
    <path d="M0 58H168Q184 60 184 80V206Q176 224 150 206L142 196 170 200V72Q168 70 160 70H0Z" fill={C.water} />
    <path d="M138 197H360V214H210Q176 236 138 198Z" fill={C.water} />
    <path d="M188 222l7-10 8 7zM202 217l6-8 7 6z" fill={C.dark} />
    <A d="M20 48L70 48" c={C.blue} />
    <Tag x={214} y={64} to={[160, 82]}>hard rock (wears away slowly)</Tag><Tag x={214} y={128} to={[112, 140]}>soft rock (wears away fast)</Tag><Tag x={214} y={98} to={[152, 100]}>overhang will collapse</Tag><Tag x={224} y={180} to={[172, 212]}>plunge pool</Tag>
    <A d="M120 22L40 22" c={C.red} w={2.4} /><T x={128} y={26} a="start" b c={C.red}>waterfall retreats upstream, leaving a gorge</T>
  </>],
  meander: [200, <>
    {[['1. Meander', 0], ['2. Neck narrows', 120], ['3. Ox-bow lake', 240]].map(([t, x], i) => (
      <g key={t} transform={`translate(${x} 0)`}>
        <R x={3} y={20} w={114} h={122} f={C.leaf} />
        {i === 0 && <path d="M3 112C40 118 44 96 38 74C30 40 90 36 84 74C80 98 84 116 117 112" stroke={C.water} strokeWidth="13" fill="none" />}
        {i === 1 && <path d="M3 112C48 122 56 104 40 80C18 38 104 34 80 80C66 104 74 120 117 112" stroke={C.water} strokeWidth="13" fill="none" />}
        {i === 2 && <><path d="M3 114H117" stroke={C.water} strokeWidth="13" /><path d="M44 92C18 42 102 40 76 92" stroke={C.water} strokeWidth="12" fill="none" /><path d="M40 101H80" stroke={C.sand} strokeWidth="7" /></>}
        <T x={60} y={13} b s={11}>{t}</T>
      </g>
    ))}
    <circle cx="26" cy="60" r="3.500" fill={C.red} /><circle cx="50" cy="78" r="3.500" fill={C.sun} stroke={C.ink} strokeWidth=".6" />
    <circle cx="14" cy="160" r="4" fill={C.red} /><T x={24} y={164} a="start" s={10.5}>outside bend: fast water erodes a river cliff</T>
    <circle cx="14" cy="180" r="4" fill={C.sun} stroke={C.ink} strokeWidth=".6" /><T x={24} y={184} a="start" s={10.5}>inside bend: slow water deposits a slip-off slope</T>
  </>],
  stack: [190, <>
    <R x={0} y={0} w={360} h={150} f={C.sky} r={0} />{sea(118, 40)}
    <path d="M0 40H96V130H0Z" fill={C.rock} /><path d="M0 34H96V42H0Z" fill={C.green} />
    <path d="M78 130V104Q88 92 96 104V130Z" fill={C.ink} opacity=".75" />
    <path d="M110 40H190V130H168V96Q150 70 134 96V130H110Z" fill={C.rock} /><path d="M110 34H190V42H110Z" fill={C.green} />
    <path d="M216 44H246L250 130H212Z" fill={C.rock} /><path d="M216 38H246V46H216Z" fill={C.green} />
    <path d="M292 112H330L336 130H288Z" fill={C.rock} />
    <path d="M0 128H360V158H0Z" fill={C.water} opacity=".75" />
    {[['1. Cave', 60], ['2. Arch', 150], ['3. Stack', 231], ['4. Stump', 311]].map(([t, x]) => <T key={t} x={x} y={24} b>{t}</T>)}
    <T x={48} y={174} s={10}>waves open{'\n'}a crack</T><T x={150} y={174} s={10}>cave cuts{'\n'}right through</T><T x={231} y={174} s={10}>roof falls in</T><T x={311} y={174} s={10}>base is{'\n'}worn away</T>
  </>],
  drift: [190, <>
    {sea(0, 190)}<path d="M0 108H270Q318 104 344 70L350 78Q322 122 276 132L360 190H0Z" fill={C.sand} />
    <path d="M0 158H290L330 190H0Z" fill={C.leaf} />
    {[20, 75, 130, 185].map((x) => <g key={x}><A d={`M${x} 124L${x + 38} 96`} c={C.red} w={2.2} /><A d={`M${x + 40} 97L${x + 52} 124`} c={C.blue} w={2.2} /></g>)}
    <A d="M60 78L100 50" c={C.paper} w={3} /><T x={110} y={50} a="start" c={C.paper} b>wind and waves arrive at an angle</T>
    <circle cx="16" cy="146" r="4" fill={C.red} /><T x={25} y={150} a="start" s={10.5}>swash</T><circle cx="76" cy="146" r="4" fill={C.blue} /><T x={85} y={150} a="start" s={10.5}>backwash</T>
    <Tag x={262} y={84} a="end" to={[318, 98]}>spit</Tag><A d="M120 178L230 178" w={2.4} /><T x={112} y={182} a="end" s={10.5}>sediment moves</T>
  </>],
  glacier: [210, <>
    <R x={0} y={0} w={174} h={150} f={C.sky} /><R x={186} y={0} w={174} h={150} f={C.sky} />
    <path d="M0 30L87 128 174 30V150H0Z" fill={C.rock} /><path d="M78 118Q87 112 96 118L87 128Z" fill={C.water} />
    <path d="M186 30C214 44 216 128 240 128H306C330 128 332 44 360 30V150H186Z" fill={C.rock} /><path d="M264 124h18l-4 6h-10z" fill={C.water} />
    <path d="M240 128H306" stroke={C.green} strokeWidth="5" />
    <T x={87} y={20} b>Before: V-shaped</T><T x={273} y={20} b>After: U-shaped</T><A d="M176 86L186 86" w={2.6} c={C.red} />
    <T x={87} y={168} s={10.5}>cut by a river</T><T x={273} y={168} s={10.5}>widened and deepened by ice</T>
    <T x={180} y={194} s={11} c={C.main} b>Plucking pulls rock away. Abrasion grinds it down.</T>
  </>],
  cells: [236, <>
    <path d="M42 196A128 128 0 0 1 298 196Z" fill={C.leaf} /><path d="M42 196H298" stroke={C.red} strokeWidth="3" />
    <T x={170} y={150} b s={12}>Northern{'\n'}hemisphere</T>
    {[[15, 'Hadley', C.orange], [45, 'Ferrel', C.purple], [75, 'Polar', C.blue]].map(([deg, t, c]) => {
      const r = (deg * Math.PI) / 180
      const x = 170 + 148 * Math.cos(r)
      const y = 196 - 148 * Math.sin(r)
      return <g key={t}><ellipse cx={x} cy={y} rx="16" ry="31" fill={C.paper} stroke={c} strokeWidth="3" transform={`rotate(${-deg} ${x} ${y})`} /><T x={x} y={y + 4} b s={10} c={c}>{t}</T></g>
    })}
    <T x={170} y={218} b c={C.red}>Equator (0°): air rises, low pressure, heavy rain</T><T x={170} y={232} s={10} c={C.soft}>rainforests</T>
    <Tag x={36} y={124} a="end" to={[59, 132]}>30° N</Tag><T x={4} y={138} a="start" s={10}>air sinks:{'\n'}deserts</T><Tag x={84} y={70} a="end" to={[106, 85]}>60° N</Tag><T x={84} y={84} a="end" s={10}>air rises: rain</T><Tag x={128} y={40} a="end" to={[170, 68]}>90° N</Tag><T x={128} y={53} a="end" s={10}>air sinks: cold, dry</T>
  </>],
  relief: [200, <>
    <R x={0} y={0} w={360} h={170} f={C.sky} r={0} />{sea(150, 50, 0, 90)}
    <path d="M90 200V152L200 56 300 160H360V200Z" fill={C.rock} /><path d="M200 56L184 70 194 74 202 68 212 76 216 73Z" fill={C.paper} /><path d="M90 152L160 91 170 104 100 200H90Z" fill={C.green} opacity=".7" />
    {cloud(150, 44, 1.5, '#9fabb5')}{cloud(188, 34, 1.3, '#9fabb5')}{rain(128, 60, 6)}
    <A d="M24 138C60 132 96 104 116 86" c={C.red} w={2.6} /><A d="M222 40C260 50 290 90 320 130" c={C.orange} w={2.6} />
    <T x={8} y={100} a="start" s={10.5}>1. warm, wet{'\n'}air blows in</T><T x={14} y={26} a="start" s={10.5}>2. air rises, cools{'\n'}and condenses</T><T x={98} y={74} s={10.5} b c={C.blue}>3. rain</T><T x={286} y={50} a="start" s={10.5}>4. dry air{'\n'}sinks and{'\n'}warms</T><T x={318} y={184} b s={11}>rain shadow</T>
  </>],
  greenhouse: [215, <>
    <R x={0} y={0} w={360} h={215} f="#e8eff5" r={6} /><path d="M0 178Q180 150 360 178V215H0Z" fill={C.green} />
    <path d="M0 96Q180 62 360 96" stroke={C.purple} strokeWidth="16" fill="none" opacity=".25" />
    <circle cx="34" cy="32" r="20" fill={C.sun} />
    <A d="M52 48L128 156" c={C.sun} w={4} /><A d="M160 160L186 24" c={C.red} w={2.6} /><A d="M208 160C222 110 236 84 252 98L268 158" c={C.red} w={3.4} /><A d="M286 162C296 118 312 92 326 108L338 160" c={C.red} w={3.4} />
    <T x={64} y={34} a="start" s={10.5}>1. sunlight warms{'\n'}the Earth</T><T x={196} y={24} a="start" s={10.5}>2. some heat escapes</T>
    <T x={262} y={66} s={10.5} b c={C.purple}>greenhouse gases</T><T x={262} y={190} c={C.paper} b s={10.5}>3. the rest is sent back down</T><T x={70} y={196} c={C.paper} b>Earth</T>
  </>],
  rainforest: [230, <>
    <R x={0} y={0} w={360} h={230} f={C.sky} r={0} /><R x={0} y={206} w={360} h={24} f={C.dark} r={0} />
    {[[60, 34], [196, 28]].map(([x, y]) => <g key={x}><R x={x - 4} y={y} w={8} h={176} f={C.dark} r={0} /><O x={x} y={y} r={30} ry={17} f="#2f7d3b" /></g>)}
    {[16, 98, 134, 232].map((x, i) => <g key={x}><R x={x - 3} y={92} w={6} h={116} f={C.dark} r={0} /><O x={x} y={86 + (i % 2) * 5} r={30} ry={17} f={C.green} /></g>)}
    {[36, 82, 118, 166, 214].map((x) => <g key={x}><R x={x - 2} y={148} w={4} h={60} f={C.dark} r={0} /><O x={x} y={146} r={17} ry={10} f="#7fb95f" /></g>)}
    {[12, 40, 66, 96, 126, 150, 182, 208, 236].map((x) => <path key={x} d={`M${x} 206q-8-14-10-8m10 8q0-16 3-13m-3 13q8-12 11-7`} stroke="#5b8f3e" strokeWidth="2.500" fill="none" />)}
    <R x={262} y={0} w={98} h={230} f={C.paper} r={0} />
    {[['Emergents', 'tallest trees, sun', 24], ['Canopy', 'most life lives here', 84], ['Under canopy', 'shade, young trees', 142], ['Forest floor', 'dark, dead leaves', 196]].map(([t, s, y]) => <g key={t}><T x={268} y={y} a="start" b c={C.main}>{t}</T><T x={268} y={y + 13} a="start" s={9.5}>{s}</T></g>)}
  </>],
  pyramids: [218, <>
    <T x={88} y={14} b>Young and growing</T><T x={272} y={14} b>Ageing and shrinking</T><T x={88} y={30} s={10} c={C.soft}>for example Niger</T><T x={272} y={30} s={10} c={C.soft}>for example Japan</T>
    {pyramid(88, [3, 7, 11, 17, 24, 31, 40, 50, 60, 68], C.red)}{pyramid(272, [24, 38, 50, 56, 54, 60, 50, 44, 38, 32], C.red)}
    <T x={180} y={52} s={10}>80+</T><T x={180} y={122} s={10}>40s</T><T x={180} y={186} s={10}>0 to 9</T>
    <R x={96} y={200} w={11} h={11} f={C.blue} r={1} /><T x={111} y={210} a="start" s={10.5}>male</T><R x={156} y={200} w={11} h={11} f={C.red} r={1} /><T x={171} y={210} a="start" s={10.5}>female</T><T x={218} y={210} a="start" s={10.5} c={C.soft}>wider = more people</T>
  </>],
  burgess: [206, <>
    {[[92, '#dfeadb'], [74, '#f4dfa6'], [56, '#e8b06a'], [38, '#cf7b5c'], [20, '#7a3b4a']].map(([r, f]) => <circle key={r} cx="104" cy="102" r={r} fill={f} stroke={C.paper} strokeWidth="1.5" />)}
    <T x={104} y={106} c={C.paper} b>CBD</T>
    {[['CBD: shops and offices, costly land', 24, [116, 92], '#7a3b4a'], ['Inner city: factories, old housing', 58, [134, 86], '#cf7b5c'], ['Low-class housing', 92, [152, 92], '#e8b06a'], ['Middle-class suburbs', 126, [168, 112], '#f4dfa6'], ['Wealthy commuter zone', 160, [184, 134], '#dfeadb']].map(([t, y, to]) => <Tag key={t} x={206} y={y} to={to} s={10}>{t.length > 22 ? t.replace(': ', ':\n') : t}</Tag>)}
  </>],
  contours: [212, <>
    <T x={92} y={14} b>On the map</T><T x={270} y={14} b>In real life</T>
    {[[84, 74], [68, 58], [52, 42], [36, 26]].map(([r, ry], i) => <O key={r} x={92 + i * 9} y={112} r={r} ry={ry} f="none" c="#b5652d" w={1.6} />)}
    {[['50', 12, 116], ['100', 40, 116], ['150', 68, 116], ['200', 96, 116]].map(([t, x, y]) => <T key={t} x={x} y={y} s={9.5} halo>{t}</T>)}
    <path d="M196 180L256 118 300 64 316 58 330 96 344 180Z" fill={C.leaf} />{[150, 120, 90].map((y) => <L key={y} d={`M196 ${y}H350`} c="#b5652d" w={1} dash="4 3" />)}
    <T x={224} y={196} s={10.5}>lines far apart:{'\n'}gentle slope</T><T x={318} y={196} s={10.5}>lines close:{'\n'}steep slope</T>
  </>],
  gridref: [190, <>
    <R x={40} y={20} w={150} h={135} f="#eef4e6" r={0} />
    {[0, 1, 2, 3].map((i) => <g key={i}><L d={`M${40 + i * 50} 20V155`} c={C.blue} w={1} /><L d={`M40 ${20 + i * 45}H190`} c={C.blue} w={1} /><T x={40 + i * 50} y={170} s={11}>{24 + i}</T><T x={26} y={159 - i * 45} s={11}>{61 + i}</T></g>)}
    <R x={90} y={65} w={50} h={45} f={C.sun} r={0} /><circle cx="120" cy="83" r="4" fill={C.red} />
    <T x={210} y={44} a="start" b>Four figures: 25 62</T><T x={210} y={59} a="start" s={10.5}>along to 25, then up to 62.{'\n'}It names the whole square.</T>
    <T x={210} y={106} a="start" b c={C.red}>Six figures: 256 626</T><T x={210} y={121} a="start" s={10.5}>split the square into tenths:{'\n'}6 along and 6 up.{'\n'}It names the red dot.</T>
    <T x={115} y={186} s={10} c={C.soft}>eastings</T>
  </>],
  urbanHeat: [170, <>
    <R x={0} y={96} w={360} h={74} f={C.leaf} r={0} />
    <path d="M6 72C70 70 90 60 120 40S220 10 236 44S300 70 354 72" stroke={C.red} strokeWidth="3" fill="none" />
    {[[116, 70], [134, 54], [152, 38], [172, 30], [192, 44], [210, 60], [228, 74]].map(([x, y]) => <g key={x}><R x={x} y={y + 34} w={15} h={104 - y} f={C.grey} r={1} />{[0, 1, 2].map((i) => <rect key={i} x={x + 4} y={y + 40 + i * 12} width="7" height="5" fill={C.sun} />)}</g>)}
    {[20, 46, 72, 290, 318, 342].map((x) => <g key={x}><R x={x - 2} y={104} w={4} h={18} f={C.dark} r={0} /><circle cx={x} cy="98" r="11" fill={C.green} /></g>)}
    <T x={50} y={64} s={10.5}>30 °C</T><T x={178} y={18} b c={C.red}>33 °C</T><T x={318} y={64} s={10.5}>30 °C</T><T x={48} y={152}>countryside</T><T x={178} y={158} b halo>city</T><T x={318} y={152}>countryside</T>
  </>],
}
