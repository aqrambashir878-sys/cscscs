import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../data';
import CaseIllustration from './CaseIllustration';
import { fmt } from '../utils/format';

export default function CaseCard({ caseData, onOpen, isFavorite, onFavorite, opened = 0 }) {
  const remaining = Math.max(0, caseData.maxSupply - opened);
  return <motion.article
    style={{ '--case-color': caseData.color }}
    whileHover={{ y: -4 }}
    className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/[0.045] p-6 backdrop-blur-xl [overflow-wrap:anywhere] sm:p-7"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-20 transition-opacity duration-300 group-hover:opacity-35"
      style={{ background: 'radial-gradient(ellipse at 95% 0%, var(--case-color), transparent 68%)' }}
    />

    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-3 text-sm text-slate-300">
        <span className="h-0.5 w-7 shrink-0 bg-[var(--case-color)]" />
        {CATEGORIES[caseData.category]}
      </span>
      <button
        type="button"
        className={`icon-button ${isFavorite ? 'text-rose-300' : 'text-slate-300'}`}
        aria-label={`Избранное: ${caseData.name}`}
        aria-pressed={isFavorite}
        onClick={onFavorite}
      >
        <Heart size={19} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
    </div>

    <button type="button" className="mt-6 block w-full text-left" onClick={onOpen}>
      <CaseIllustration caseData={caseData} />
      <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
        {caseData.name}
      </h3>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <span className="caption">Осталось {remaining} из {caseData.maxSupply}</span>
        <span className="text-xl font-medium tabular-nums text-cyan-200">{fmt(caseData.price)} ₽</span>
      </div>
    </button>
  </motion.article>;
}