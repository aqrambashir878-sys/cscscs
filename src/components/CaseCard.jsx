import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../data';
import CaseIllustration from './CaseIllustration';
import { fmt } from '../utils/format';

export default function CaseCard({ caseData, onOpen, isFavorite, onFavorite, opened = 0 }) {
  const remaining = Math.max(0, caseData.maxSupply - opened);
  return <motion.article className="case-card" style={{ '--case-color': caseData.color }} whileHover={{ y: -4 }}>
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-semibold" style={{ color: caseData.color }}>{CATEGORIES[caseData.category]}</span>
      <button type="button" className={`icon-button ${isFavorite ? 'text-rose-300' : 'text-slate-300'}`}
        aria-label={`Избранное: ${caseData.name}`} aria-pressed={isFavorite} onClick={onFavorite}>
        <Heart size={19} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
    </div>
    <button type="button" className="block w-full text-left" onClick={onOpen}>
      <CaseIllustration caseData={caseData} />
      <h3 className="font-black text-xl">{caseData.name}</h3>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <span className="caption">Осталось {remaining} из {caseData.maxSupply}</span>
        <span className="text-sm font-bold text-cyan-200">{fmt(caseData.price)} BC</span>
      </div>
    </button>
  </motion.article>;
}
