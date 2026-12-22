import { Component, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CASE_MOTIFS, GenericMotif } from './caseMotifs';

const ease = [0.22, 1, 0.36, 1];

function Frame({ children }) {
  return <div aria-hidden="true" className="relative isolate aspect-[400/260] w-full overflow-hidden rounded-2xl"
    style={{ aspectRatio: '400 / 260' }}>{children}</div>;
}

function Placeholder() {
  return <Frame><div className="absolute inset-0 grid place-items-center bg-slate-950/40">
    <svg viewBox="0 0 400 260" className="h-full w-full" fill="none">
      <rect x="115" y="96" width="170" height="104" rx="14" stroke="#64748b" />
      <path d="M173 96V79h54v17M115 126h170M188 120h24v15h-24" stroke="#94a3b8" strokeWidth="3" />
      <path d="m184 161 16-10 16 10-16 10z" stroke="#94a3b8" />
    </svg>
    <span className="absolute bottom-[12%] text-xs text-slate-400">Арт в подготовке</span>
  </div></Frame>;
}

class ArtworkBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Placeholder /> : this.props.children; }
}

function Atmosphere({ effect, accent, secondary }) {
  if (effect === 'smoke') return <g fill="none" stroke={secondary} strokeWidth="12" opacity=".14" strokeLinecap="round">
    <path d="M68 170c-34-44 20-45 1-80s43-42 54-22M291 169c59-26-3-56 32-80s-5-44-23-48" />
    <path d="M111 89c-28-36 18-40 1-67M267 74c-17-25 22-30 16-57" strokeWidth="7" />
  </g>;
  if (effect === 'ice') return <g stroke={secondary} fill="none" opacity=".65">
    {[[62,79,9], [327,58,11], [307,191,6], [95,211,5]].map(([x,y,r]) =>
      <g key={x} transform={`translate(${x} ${y})`}><path d={`M${-r} 0h${r*2}M0 ${-r}v${r*2}M${-r*.7} ${-r*.7}l${r*1.4} ${r*1.4}m${-r*1.4} 0 ${r*1.4} ${-r*1.4}`} /></g>)}
    <path d="m76 169-9-26 12-16 7 30zM315 135l11-33 8 22-11 30z" fill={accent} fillOpacity=".15" />
  </g>;
  if (effect === 'fire') return <g fill={secondary} opacity=".6">
    {[[77,143], [310,83], [109,59], [283,208], [330,155], [146,37]].map(([x,y]) =>
      <path key={x} d={`M${x} ${y}q-6-8 2-16 6 13-2 16`} />)}
    <path d="M81 206q-24-26-9-45-1 17 12 19 2-19 14-29-5 33 8 44zM300 203q22-26 11-54 23 17 20 45z" opacity=".25" />
  </g>;
  if (effect === 'tech') return <g fill="none" stroke={secondary} opacity=".55" strokeWidth="1.5">
    <path d="M46 153h23v-41h24M300 60h29v34h23M71 68h37M296 204h37v-30M141 41h25v17" />
    {[[46,153], [352,94], [71,68], [333,174]].map(([cx,cy]) => <circle key={cx} cx={cx} cy={cy} r="3" fill={accent} />)}
    <path d="m66 184 9-9m257-45 9-9M106 45l6-6" stroke={accent} strokeWidth="3" />
  </g>;
  return <g fill={secondary} opacity=".65">
    {[[73,97], [321,83], [95,193], [302,207]].map(([x,y]) =>
      <path key={x} d={`m${x} ${y-5} 2 4 5 1-5 2-2 5-1-5-5-2 5-1z`} />)}
    <circle cx="136" cy="48" r="2" /><circle cx="284" cy="46" r="1.5" />
  </g>;
}

function Artwork({ caseData = {} }) {
  const reduced = useReducedMotion();
  const uid = `case-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const accent = typeof caseData.color === 'string' && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(caseData.color)
    ? (caseData.color.length === 4 ? '#' + [...caseData.color.slice(1)].map(c => c+c).join('') : caseData.color) : '#93c5fd';
  const theme = Object.hasOwn(CASE_MOTIFS, caseData.id) ? CASE_MOTIFS[caseData.id] : null;
  const { Motif = GenericMotif, secondary = '#cbd5e1', tertiary = '#64748b', effect = 'sparks' } = theme ?? {};
  const paint = name => `url(#${uid}-${name})`;

  return <Frame>
    <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 50% 48%, ${accent}28, transparent 68%), linear-gradient(145deg, #101b2b, #060c17)` }} />
    <motion.div className="pointer-events-none absolute inset-0"
      initial={false} animate={{ opacity: reduced ? .5 : [.4, .75, .4] }}
      transition={{ type: 'tween', duration: reduced ? 0 : 4.8, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
      style={{ background: `radial-gradient(ellipse at 50% 55%, ${accent}45, transparent 62%)` }} />
    <motion.div className="absolute inset-0" initial="rest" whileHover={reduced ? undefined : 'hover'}
      animate="rest" variants={{ rest: { opacity: .22 }, hover: { opacity: .8 } }}
      transition={{ type: 'tween', duration: .3, ease }}
      style={{ background: `radial-gradient(ellipse at 50% 54%, ${accent}70, transparent 70%)` }} />
    <svg viewBox="0 0 400 260" className="pointer-events-none relative block h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-body`} x1="88" y1="95" x2="291" y2="222" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38465c" /><stop offset=".38" stopColor="#172237" /><stop offset="1" stopColor="#080e19" />
        </linearGradient>
        <linearGradient id={`${uid}-lid`} x1="120" y1="75" x2="284" y2="117" gradientUnits="userSpaceOnUse">
          <stop stopColor={secondary} stopOpacity=".65" /><stop offset=".42" stopColor="#29354a" /><stop offset="1" stopColor={accent} stopOpacity=".4" />
        </linearGradient>
        <linearGradient id={`${uid}-metal`} x1="145" y1="85" x2="251" y2="188" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f8fafc" /><stop offset=".28" stopColor={secondary} /><stop offset=".53" stopColor="#64748b" /><stop offset=".7" stopColor="#e2e8f0" /><stop offset="1" stopColor={tertiary} />
        </linearGradient>
        <linearGradient id={`${uid}-accent`} x1="141" y1="90" x2="261" y2="188" gradientUnits="userSpaceOnUse">
          <stop stopColor={secondary} /><stop offset=".5" stopColor={accent} /><stop offset="1" stopColor={tertiary} />
        </linearGradient>
        <radialGradient id={`${uid}-floor`}><stop stopColor={accent} stopOpacity=".4" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
        <pattern id={`${uid}-grain`} width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7 7 0" stroke="#fff" strokeOpacity=".035" strokeWidth=".6" />
        </pattern>
      </defs>
      <ellipse cx="200" cy="223" rx="149" ry="25" fill={paint('floor')} />
      <ellipse cx="200" cy="221" rx="102" ry="10" fill="#020617" opacity=".75" />
      <Atmosphere effect={effect} accent={accent} secondary={secondary} />
      <motion.g initial={false} animate={{ y: reduced ? 0 : [-4, 4, -4] }}
        transition={{ type: 'tween', duration: 5.2, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}>
        transition={{ type: 'tween', duration: reduced ? 0 : 5.2, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}>
        <path d="M167 87V70q0-9 9-9h48q9 0 9 9v17h-12V74h-42v13z" fill="#111c2c" stroke={paint('metal')} strokeWidth="3" />
        <path d="m89 108 30-26h164l29 26-24 21H111z" fill={paint('lid')} stroke={secondary} strokeOpacity=".4" />
        <path d="m89 108 23 15 176-1 24-14v91l-24 21H111l-22-19z" fill={paint('body')} stroke={accent} strokeOpacity=".5" />
        <path d="m288 122 24-14v91l-24 21z" fill="#020617" fillOpacity=".65" />
        <path d="M112 124h175v94H112z" fill={paint('grain')} />
        <path d="M91 114h219M112 126v85M287 126v86M121 208h156" stroke={secondary} strokeOpacity=".3" />
        <path d="m90 108 21 15h178l22-15" stroke={secondary} strokeOpacity=".65" strokeWidth="2" />
        <path d="M121 87h158M98 149v32M302 144v36" stroke={accent} strokeOpacity=".5" strokeWidth="3" />
        {[126,260].map(x => <g key={x}>
          <rect x={x} y="109" width="15" height="25" rx="3" fill={paint('metal')} stroke="#020617" strokeWidth="2" />
          <path d={`M${x+4} 117h7m-7 5h7`} stroke="#263348" strokeWidth="2" />
        </g>)}
        {[[101,137], [101,195], [297,137], [297,195]].map(([cx,cy]) => <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="3" fill="#526077" /><path d={`m${cx-1} ${cy+1} 2-2`} stroke="#b9c5d7" />
        </g>)}
        <path d="M124 196h25m-25 4h17M254 196h22m-22 4h14" stroke={accent} strokeOpacity=".65" strokeWidth="2" />
        <Motif accent={accent} secondary={secondary} tertiary={tertiary} paint={paint} />
      </motion.g>
      <path d="M32 222h32m272 0h32M35 219v6m330-6v6" stroke={accent} strokeOpacity=".3" />
    </svg>
  </Frame>;
}

export default function CaseIllustration({ caseData }) {
  return <ArtworkBoundary key={`${caseData?.id ?? 'unknown'}:${caseData?.color ?? ''}`}>
    <Artwork caseData={caseData ?? {}} />
  </ArtworkBoundary>;
}
