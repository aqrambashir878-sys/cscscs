// Motifs use shared coordinates and instance-scoped gradient references.
function Coin({ x = 200, y = 147, r = 29, accent, paint }) {
  return <g><circle cx={x} cy={y} r={r} fill={paint('accent')} stroke={accent} strokeWidth="2" />
    <circle cx={x} cy={y} r={r-5} fill="#0c1626" fillOpacity=".7" stroke={accent} />
    <path d={`M${x-5} ${y-13}v26m10-26v26m-15-20h16m-16 14h16`} stroke={accent} strokeWidth="3" /></g>;
}
function Pistol({ paint, transform = '' }) {
  return <g transform={transform} stroke="#0b1220" strokeWidth="2" strokeLinejoin="round">
    <path d="m148 120 87-8 20 8-1 18-40 5-4 16-19 3-4-16-11 36-25-5 13-40-16-1z" fill={paint('metal')} />
    <path d="m156 123 81-7 12 7-1 8-88 8z" fill={paint('accent')} />
    <path d="m188 143 18-2-2 12-11 2z" fill="#070e19" /><path d="m160 151 10 3m-12 4 10 3m-12 4 10 3" stroke="#475569" />
    <path d="m224 118 1 13m6-14 1 13m6-12 1 12" stroke="#e2e8f0" strokeOpacity=".5" /></g>;
}
function Blade({ paint, transform = '' }) {
  return <g transform={transform} strokeLinejoin="round">
    <path d="m199 163-9-17 51-68-9 38z" fill={paint('metal')} stroke="#e2e8f0" strokeWidth="1.5" />
    <path d="m196 150 40-60-30 61z" fill="#fff" fillOpacity=".3" />
    <path d="m182 145 24 15-5 8-25-16z" fill={paint('accent')} stroke="#172033" strokeWidth="2" />
    <path d="m180 154 16 10-20 30-15-11z" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
    <path d="m177 163 11 7m-16 0 11 7m-16 0 11 7" stroke="#64748b" strokeWidth="2" /></g>;
}
function Crown({ paint }) {
  return <g strokeLinejoin="round"><path d="m153 122 24 13 23-33 24 33 24-13-13 49h-70z" fill={paint('accent')} stroke="#fef3c7" strokeWidth="2" />
    <path d="M166 159h68m-64 8h60" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
    <path d="m200 126 9 16-9 13-9-13z" fill="#101827" stroke="#f8fafc" /><circle cx="154" cy="120" r="4" fill="#fef3c7" /><circle cx="200" cy="100" r="4" fill="#fef3c7" /><circle cx="248" cy="120" r="4" fill="#fef3c7" /></g>;
}
function Dragon({ paint, accent, transform = '' }) {
  return <g transform={transform} strokeLinejoin="round">
    <path d="m167 175-24-22 8-37 27 16-6-39 24 24 13-39 10 28 31 11-18 8 14 17-29-3-17 17 16 21-23 10-5-16-15 7z" fill={paint('accent')} stroke={accent} strokeWidth="2" />
    <path d="m175 143-23-21 10 30 16 11m17-13 9-18 17-9m-44 56 11-11" stroke="#fff" strokeOpacity=".45" strokeWidth="2" />
    <path d="m216 115 10 3-9 4" fill="#f8fafc" /><path d="m222 142 25 15-22-4 20 22-29-13" stroke="#fbbf24" strokeWidth="3" />
    {[0,1,2,3].map(i => <path key={i} d={`m${174+i*7} ${147-i*4} 5 5-5 5`} stroke="#0c1626" strokeOpacity=".6" />)}</g>;
}
function Crystal({ paint, transform = '' }) {
  return <g transform={transform} stroke="#d9faff" strokeWidth="1.5" strokeLinejoin="round">
    <path d="m200 84 24 50-24 54-24-54z" fill={paint('accent')} /><path d="m200 84-6 50 6 54 8-54z" fill="#e0faff" fillOpacity=".5" />
    <path d="m166 120 17 27-5 36-22-29zM231 119l14 34-22 30-5-36z" fill={paint('accent')} /><path d="m166 120 3 34 9 29m53-64 4 34-12 30" strokeOpacity=".5" /></g>;
}
function Flame({ paint, transform = '' }) {
  return <g transform={transform}><path d="M200 80c15 25-8 36 13 44l10-25c6 19 32 39 19 67-14 31-67 28-80 1-15-30 14-42 12-62l15 25c12-16 3-29 11-50z" fill={paint('accent')} stroke="#fed7aa" strokeWidth="1.5" />
    <path d="M199 129c9 17-3 20 10 26l9-11c9 25-6 38-20 36-19-2-24-20-13-34l6 13z" fill="#ffedac" /><path d="M193 175q-8-11 7-20 14 14 2 23" fill="#fff" fillOpacity=".8" /></g>;
}
function Target({ accent, transform = '' }) {
  return <g transform={transform} stroke={accent} fill="none">
    <circle cx="200" cy="143" r="39" strokeOpacity=".6" /><circle cx="200" cy="143" r="26" strokeWidth="2" /><circle cx="200" cy="143" r="9" />
    <path d="M147 143h28m50 0h28M200 90v28m0 50v28" strokeWidth="2" /></g>;
}
function Trophy({ paint }) {
  return <g fill={paint('accent')} stroke="#fef3c7" strokeWidth="2" strokeLinejoin="round">
    <path d="M177 111h46v20q0 25-23 28-23-3-23-28zM195 158h10v18h17v9h-44v-9h17z" />
    <path d="M177 118h-17v9q0 20 24 20m39-29h17v9q0 20-24 20" fill="none" strokeWidth="4" />
    <path d="m200 118 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#fff" fillOpacity=".65" stroke="none" /></g>;
}
export function GenericMotif({ paint, accent }) {
  return <g><path d="m200 108 32 19v37l-32 19-32-19v-37z" fill={paint('accent')} fillOpacity=".4" stroke={accent} strokeWidth="2" />
    <path d="m168 127 32 19 32-19m-32 19v37" stroke={accent} strokeWidth="2" /></g>;
}
function Eco(p) {
  return <g><g stroke={p.accent} strokeWidth="3" fill="none"><path d="M167 119a40 40 0 0 1 69 6m-7-16 8 17-18-1M233 167a40 40 0 0 1-69-6m7 16-8-17 18 1" /></g>
    <Coin {...p} r={25} /><path d="M197 147q-17-22 13-25 4 21-13 25m0 0-5 16" fill="#4ade80" stroke="#bbf7d0" strokeWidth="2" /></g>;
}
function PistolBank(p) {
  return <g><circle cx="200" cy="145" r="43" fill="#0b1220" stroke={p.accent} strokeWidth="6" /><circle cx="200" cy="145" r="36" stroke={p.secondary} strokeDasharray="3 7" />
    <Pistol {...p} transform="translate(40 38) scale(.8)" /><path d="M151 103v17m98-17v17M155 180h90" stroke={p.secondary} strokeWidth="3" /></g>;
}
function LuckyDeagle(p) {
  return <g><path d="M183 105c-20-24-44 5-17 16-31 5-21 35 5 24-10 29 22 37 24 8 16 24 42 3 21-17 29 1 29-30 2-28 17-24-13-40-25-14z" fill={p.accent} fillOpacity=".2" stroke={p.secondary} />
    <Pistol {...p} transform="rotate(-12 200 143)" /><path d="m241 85 3 9 10 3-10 3-3 9-3-9-10-3 10-3z" fill={p.secondary} /></g>;
}
function LuckyShot(p) {
  return <g><path d="M128 172h58m-51-9h44m58-49 32-10m-30 18 30-1" stroke={p.accent} strokeWidth="2" /><Target {...p} transform="translate(55 12) scale(.85)" />
    <path d="m161 153 55-26 8 12-55 26-13-3z" fill={p.paint('metal')} stroke={p.secondary} /><path d="m208 131 9 12" stroke={p.accent} strokeWidth="4" /></g>;
}
function OneTap(p) {
  return <g><Target {...p} /><path d="m195 121 10-6v49h-11v-32l-7 4-5-8z" fill={p.paint('accent')} />
    <path d="m231 119 6-8m-4 18 12-2m-59 49-5 9" stroke={p.secondary} strokeWidth="3" /><circle cx="231" cy="130" r="4" fill="#0a101a" stroke={p.secondary} /></g>;
}
function MidRisk(p) {
  return <g><path d="m152 178 48-86 48 86z" fill={p.accent} fillOpacity=".12" stroke={p.accent} strokeWidth="3" />
    <path d="m170 171 18-25-9-13 22-29 8 29 16 13-8 25" stroke={p.secondary} strokeWidth="3" />
    <path d="M200 125v22" stroke={p.accent} strokeWidth="6" /><circle cx="200" cy="158" r="4" fill={p.accent} />
    <path d="m143 143 17-6m84 7 16-9" stroke={p.tertiary} strokeWidth="2" /></g>;
}
function SmokeJackpot(p) {
  return <g><path d="M151 147q-29-22-4-36-9-31 23-28 12-22 33-7 32-15 38 13 31 0 22 27 29 20 1 37" fill={p.secondary} fillOpacity=".14" stroke={p.secondary} strokeOpacity=".4" />
    {[171,200,229].map(x => <g key={x}><rect x={x-13} y="128" width="26" height="39" rx="5" fill="#0a1220" stroke={p.accent} /><path d={`m${x-6} 138h12l-9 20`} stroke={p.paint('accent')} strokeWidth="4" /></g>)}
    <path d="M160 175h80" stroke={p.accent} strokeWidth="3" /></g>;
}
function ForceBuy(p) {
  return <g><Pistol {...p} transform="translate(15 5) scale(.85)" />
    <path d="m214 129 32 10-6 40-31 9-18-18 9-29z" fill="#101b2b" stroke={p.accent} strokeWidth="2" />
    <path d="m225 139-17 20h14l-8 20 24-28h-15l8-12" fill={p.paint('accent')} />
    <ellipse cx="160" cy="181" rx="18" ry="5" fill={p.accent} /><path d="M142 176v5m36-5v5" stroke={p.secondary} /></g>;
}
function FullBuy(p) {
  return <g><path d="m200 92 44 17-6 49-38 31-38-31-6-49z" fill={p.paint('accent')} fillOpacity=".25" stroke={p.accent} strokeWidth="2" />
    <path d="m181 110-13 19 11 43h42l11-43-13-19-10 13h-18z" fill={p.paint('metal')} stroke={p.secondary} />
    <path d="M184 141h32m-32 8h32m-29 8h26" stroke="#152133" strokeWidth="3" /><path d="m228 162 7 7 15-17" stroke={p.accent} strokeWidth="4" /></g>;
}
function Clutch(p) {
  return <g><path d="m200 94 13 27 30 4-22 21 5 31-26-15-26 15 5-31-22-21 30-4z" fill={p.paint('accent')} stroke={p.secondary} strokeWidth="2" />
    <path d="m196 129 8-4v28h-8v-18l-5 2-2-5z" fill="#111827" />
    {[0,1,2,3,4].map(i => <circle key={i} cx={160+i*20} cy="188" r="4" fill={i===2 ? p.secondary : '#172237'} stroke={p.accent} />)}</g>;
}
function AllIn(p) {
  return <g><ellipse cx="200" cy="148" rx="48" ry="39" stroke={p.accent} strokeWidth="4" strokeDasharray="9 5" />
    <path d="M188 121h16q22 0 15 16 15 20-13 27h-18zm10 9v8h8q6-5-1-8zm0 16v9h10q8-6 0-9z" fill={p.paint('accent')} fillRule="evenodd" />
    <path d="m145 147-13 10 13 10m110-20 13 10-13 10M155 107l-9-7m99 7 9-7" stroke={p.secondary} strokeWidth="3" /></g>;
}
function Gabe(p) {
  return <g><path d="M161 143c-3-52 81-62 81-1l-8 27-33 19-31-20z" fill={p.paint('metal')} stroke={p.secondary} />
    <path d="m164 119 15-17 35-4 23 23-22-9-28 5-15 14z" fill="#1b2638" />
    <path d="m166 132 29 1v16h-24zm37 1 29-1-4 17h-25z" fill="#0b1220" stroke={p.accent} strokeWidth="3" /><path d="M195 138h8m-14 25q11 8 23-2" stroke={p.accent} strokeWidth="2" />
    <circle cx="245" cy="104" r="12" fill={p.paint('accent')} /><path d="M242 96h6v16h-6" stroke="#0a1220" strokeWidth="2" /></g>;
}
function Secret(p) {
  return <g><path d="m200 95 44 24v49l-44 24-44-24v-49z" fill="#0b1220" stroke={p.accent} strokeWidth="2" />
    <path d="m200 109 31 17v34l-31 17-31-17v-34z" stroke={p.secondary} strokeDasharray="2 4" />
    <path d="M200 127a10 10 0 0 0-6 18l-4 15h20l-4-15a10 10 0 0 0-6-18" fill={p.paint('accent')} />
    <path d="m174 102 4-10m44 10-4-10" stroke={p.secondary} /></g>;
}
function Overtime(p) {
  return <g><circle cx="200" cy="141" r="44" fill="#111827" stroke={p.accent} strokeWidth="3" />
    <circle cx="200" cy="141" r="36" stroke={p.secondary} strokeDasharray="2 7" />
    <path d="M200 116v25l20 11M191 90h18m-9 0v8" stroke={p.secondary} strokeWidth="4" strokeLinecap="round" />
    <path d="m166 172 8 8 15-15m21 3h22m-11-11v22" stroke={p.accent} strokeWidth="3" /><circle cx="200" cy="141" r="5" fill={p.accent} /></g>;
}
function KnifeBank(p) {
  return <g><circle cx="200" cy="145" r="43" fill="#101827" stroke={p.accent} strokeWidth="3" /><circle cx="200" cy="145" r="35" stroke={p.secondary} strokeDasharray="3 5" />
    <Blade {...p} transform="rotate(-27 200 145)" /><Blade {...p} transform="translate(400 0) scale(-1 1) rotate(-27 200 145)" /></g>;
}
function Major(p) {
  return <g><path d="M140 100v83h20M260 100v83h-20" stroke={p.accent} strokeWidth="3" />
    <path d="M142 111q16 33 0 59m116-59q-16 33 0 59" stroke={p.secondary} strokeWidth="6" />
    <Trophy {...p} /><path d="m164 96 5-7m67 7-5-7M182 93h36" stroke={p.secondary} strokeWidth="2" /></g>;
}
function Cobblestone(p) {
  return <g fill={p.paint('metal')} stroke={p.secondary} strokeWidth="1.5"><path d="M160 174v-52h-6V99h13v10h11V99h13v23h-6v52m30 0v-52h-6V99h13v10h11V99h13v23h-6v52M185 132h30v42h-30z" />
    <path d="M191 174v-20a9 9 0 0 1 18 0v20" fill="#101827" /><path d="M161 136h22m-22 13h22m34-13h22m-22 13h22" stroke="#475569" />
    {[173,198,223].map((x,i) => <path key={x} d={`m${x-13} ${180+i%2*6} 22-5 10 8-22 5z`} fill={p.paint('accent')} />)}</g>;
}
function DragonFortune(p) {
  return <g><circle cx="200" cy="141" r="46" stroke={p.accent} strokeWidth="3" strokeDasharray="8 4" /><Dragon {...p} transform="translate(30 20) scale(.85)" />
    <path d="m200 82 7 8-7 8-7-8zM246 170l8 6-8 6-8-6z" fill={p.secondary} /><path d="m161 180 34 9 35-10" stroke={p.accent} strokeWidth="4" /></g>;
}
function IceRift(p) {
  return <g><path d="m150 112 25 22-25 42m100-64-25 22 25 42" stroke={p.accent} strokeOpacity=".6" strokeWidth="3" />
    <Crystal {...p} /><path d="m196 107 9 18-12 13 12 15-8 23" stroke="#fff" strokeWidth="2" /></g>;
}
function Anomaly(p) {
  return <g><ellipse cx="200" cy="142" rx="51" ry="32" transform="rotate(-30 200 142)" stroke={p.accent} strokeWidth="4" />
    <ellipse cx="200" cy="142" rx="51" ry="32" transform="rotate(35 200 142)" stroke={p.secondary} strokeWidth="2" />
    <circle cx="200" cy="142" r="24" fill="#020617" stroke={p.accent} strokeWidth="2" />
    <path d="m202 120-14 23h14l-6 20 21-29h-16l8-14" fill={p.paint('accent')} /><circle cx="157" cy="116" r="5" fill={p.secondary} /><circle cx="249" cy="129" r="4" fill={p.accent} /></g>;
}
function Polaris(p) {
  return <g><circle cx="200" cy="143" r="40" stroke={p.accent} strokeOpacity=".4" /><path d="m200 88 12 40 35 15-35 11-12 38-11-38-36-11 36-15z" fill={p.paint('accent')} stroke={p.secondary} strokeWidth="2" />
    <path d="m200 114 5 24 16 5-16 4-5 21-4-21-17-4 17-5z" fill="#f0fdfa" /><path d="m156 105 12 12m64 52 12 12m-88 0 12-12m64-52 12-12" stroke={p.secondary} /></g>;
}
function Syndicate(p) {
  return <g><path d="m200 95 44 24v48l-44 23-44-23v-48z" fill="#111827" stroke={p.accent} strokeWidth="2" />
    <path d="m172 125 17 7 11-10 11 10 17-7-4 30-24 20-24-20z" fill={p.paint('accent')} />
    <path d="m180 139 13 4m14 0 13-4m-29 16h18" stroke="#07111e" strokeWidth="4" />
    <path d="M143 125h-8v32h8m114-32h8v32h-8M184 88h32" stroke={p.secondary} strokeWidth="2" /></g>;
}
function Legacy(p) {
  return <g><path d="M172 166q-15-48 28-77 43 29 28 77l-28 21z" fill="#111827" stroke={p.accent} strokeWidth="2" />
    {[0,1,2,3].map(row => <g key={row}>{[0,1,2].map(col => <path key={col} d={`m${182+col*13} ${120+row*13} 6-6 6 6-6 7z`} fill={p.paint('accent')} fillOpacity={.4+row*.15} />)}</g>)}
    <path d="m201 102-8 25 13 8-13 18 9 26" stroke="#fff3c4" strokeWidth="2" /><path d="m164 155-13-25m85 25 13-25" stroke={p.accent} strokeWidth="3" /></g>;
}
function Inferno(p) {
  return <g><path d="M153 182v-55l15-27h64l15 27v55h-26v-34a21 21 0 0 0-42 0v34z" fill="#22202b" stroke={p.accent} strokeWidth="2" />
    <path d="M158 126h84m-77-13h70m-83 31h27m43 0h25M153 162h25m44 0h25" stroke={p.secondary} strokeOpacity=".4" />
    <Flame {...p} transform="translate(66 62) scale(.67)" /></g>;
}
function Elite(p) {
  return <g><path d="M158 130q-24 29 14 48m-15-38-13-9m10 20-16-1m24 13-13 6m93-39q24 29-14 48m15-38 13-9m-10 20 16-1m-24 13 13 6" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
    <Crown {...p} /><path d="m185 188 15-6 15 6" stroke={p.secondary} strokeWidth="2" /></g>;
}
function Cyberpunk(p) {
  return <g><path d="M151 177v-43h15v-28h21v71m26 0V94h21v32h16v51M144 181h112" stroke={p.accent} strokeWidth="3" />
    <path d="m170 139 17-17 30 7 14 31-20 17-28-9z" fill="#101827" stroke={p.secondary} strokeWidth="2" />
    <path d="m173 142 50 8-9 10-32-6z" fill={p.paint('accent')} /><path d="M218 106h10m-10 8h10M170 117h10m-10 8h10m59 14h7m-7 9h7" stroke={p.secondary} strokeWidth="2" /></g>;
}
function Fire(p) {
  return <g><path d="M149 167q-15-47 20-65m62 0q35 18 20 65" stroke={p.accent} strokeWidth="3" strokeDasharray="8 4" /><Flame {...p} />
    <path d="m156 182 21 5m46 0 21-5" stroke={p.secondary} strokeWidth="2" /></g>;
}
function AncientDragon(p) {
  return <g><path d="m146 127 22-34 23 34m20 0 22-34 22 34-11 43-44 22-44-22z" fill={p.accent} fillOpacity=".12" stroke={p.accent} strokeOpacity=".55" />
    <Dragon {...p} /><path d="m155 185 8-14m82 14-8-14M185 90l15-9 15 9" stroke={p.secondary} strokeWidth="2" /></g>;
}
function Starter(p) {
  return <g><path d="m174 114 26-22 26 22v48l-26 25-26-25z" fill={p.paint('metal')} stroke={p.secondary} strokeWidth="2" />
    <path d="m188 128 30 15-30 15z" fill={p.paint('accent')} stroke={p.accent} strokeWidth="2" />
    <path d="m174 124-17 25 17 17m52-42 17 25-17 17M184 183l-5 10m37-10 5 10" stroke={p.accent} strokeWidth="3" /></g>;
}

export const CASE_MOTIFS = {
  'eco-spin': { Motif: Eco, secondary: '#bbf7d0', tertiary: '#15803d' },
  'pistol-bank': { Motif: PistolBank, secondary: '#bae6fd', tertiary: '#334155', effect: 'tech' },
  'lucky-deagle': { Motif: LuckyDeagle, secondary: '#fde68a', tertiary: '#4c1d95' },
  'lucky-shot': { Motif: LuckyShot, secondary: '#fef3c7', tertiary: '#1e3a8a', effect: 'tech' },
  'lucky-one-tap': { Motif: OneTap, secondary: '#d1fae5', tertiary: '#047857', effect: 'tech' },
  'mid-risk': { Motif: MidRisk, secondary: '#ffedd5', tertiary: '#c2410c', effect: 'smoke' },
  'smoke-jackpot': { Motif: SmokeJackpot, secondary: '#c4b5fd', tertiary: '#7c2d12', effect: 'smoke' },
  'force-buy': { Motif: ForceBuy, secondary: '#fde68a', tertiary: '#581c87', effect: 'tech' },
  'full-buy': { Motif: FullBuy, secondary: '#e0f2fe', tertiary: '#0369a1', effect: 'tech' },
  'clutch-bet': { Motif: Clutch, secondary: '#fbcfe8', tertiary: '#581c87' },
  'all-in-b': { Motif: AllIn, secondary: '#fef3c7', tertiary: '#9f1239', effect: 'fire' },
  'gabe-case': { Motif: Gabe, secondary: '#fef3c7', tertiary: '#92400e' },
  'secret-kush': { Motif: Secret, secondary: '#fef9c3', tertiary: '#854d0e', effect: 'smoke' },
  'overtime-jackpot': { Motif: Overtime, secondary: '#a5f3fc', tertiary: '#7e22ce', effect: 'tech' },
  'knife-bank': { Motif: KnifeBank, secondary: '#f8fafc', tertiary: '#a16207' },
  'major-lodge': { Motif: Major, secondary: '#fef3c7', tertiary: '#047857' },
  'cobblestone-gold': { Motif: Cobblestone, secondary: '#fde68a', tertiary: '#78350f' },
  'dragon-lore-fortune': { Motif: DragonFortune, secondary: '#fef08a', tertiary: '#991b1b', effect: 'fire' },
  snow: { Motif: IceRift, secondary: '#ecfeff', tertiary: '#0284c7', effect: 'ice' },
  frost: { Motif: Anomaly, secondary: '#e9d5ff', tertiary: '#4338ca', effect: 'tech' },
  xmas: { Motif: Polaris, secondary: '#ecfeff', tertiary: '#0e7490', effect: 'ice' },
  neon: { Motif: Syndicate, secondary: '#67e8f9', tertiary: '#6d28d9', effect: 'tech' },
  year: { Motif: Legacy, secondary: '#fef3c7', tertiary: '#b45309', effect: 'smoke' },
  inferno: { Motif: Inferno, secondary: '#fde68a', tertiary: '#b91c1c', effect: 'fire' },
  elite: { Motif: Elite, secondary: '#fef3c7', tertiary: '#a16207' },
  cyber: { Motif: Cyberpunk, secondary: '#67e8f9', tertiary: '#7e22ce', effect: 'tech' },
  fire: { Motif: Fire, secondary: '#fde68a', tertiary: '#c2410c', effect: 'fire' },
  dragon: { Motif: AncientDragon, secondary: '#fde68a', tertiary: '#166534', effect: 'fire' },
  starter: { Motif: Starter, secondary: '#dbeafe', tertiary: '#475569', effect: 'tech' },
};
