import { useState } from 'react';
import { Heart, ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../data';
import { fmt } from '../utils/format';

function CaseArtwork({ caseData }) {
  const [failed, setFailed] = useState(false);
  const src = caseData.caseImage;

  if (!src || failed) {
    return (
      <div className="my-3 flex h-36 w-full shrink-0 items-center justify-center gap-2 text-sm text-slate-300 sm:h-40">
        <ImageIcon size={17} aria-hidden="true" />
        Арт в подготовке
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="mx-auto my-3 h-36 w-full shrink-0 object-contain object-center sm:h-40"
    />
  );
}

export default function CaseCard({ caseData, onOpen, isFavorite, onFavorite, opened = 0, profile }) {
  const remaining = Math.max(0, caseData.maxSupply - opened);
  const insufficientFunds = Number.isFinite(profile?.bc) && caseData.price > profile.bc;

  return (
    <motion.article
      style={{
        '--case-color': caseData.color || '#93c5fd',
        borderColor: 'color-mix(in srgb, var(--case-color) 45%, transparent)',
        boxShadow: '0 16px 32px -22px color-mix(in srgb, var(--case-color) 55%, transparent)',
      }}
      whileHover={insufficientFunds ? undefined : { y: -4 }}
      transition={{ type: 'tween', duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-disabled={insufficientFunds || undefined}
      className={`group relative isolate flex h-full min-h-[320px] flex-col overflow-hidden rounded-3xl border bg-white/[0.045] p-5 backdrop-blur-xl [overflow-wrap:anywhere] sm:p-6 ${insufficientFunds ? 'cursor-not-allowed opacity-50' : ''}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 transition-opacity duration-300 group-hover:opacity-55"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, var(--case-color), transparent 72%)' }}
      />

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex max-w-full items-center gap-2 self-start truncate rounded-full bg-slate-950/60 px-3 py-1 text-xs font-medium text-slate-200">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--case-color)]" />
            {CATEGORIES[caseData.category]}
          </span>
          {insufficientFunds && <span className="shrink-0 rounded-full border border-rose-300/30 bg-rose-400/10 px-2 py-1 text-[10px] font-semibold text-rose-200">Недостаточно средств</span>}
        </div>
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

      <button type="button" className="mt-2 flex w-full flex-1 flex-col text-left disabled:opacity-100" onClick={onOpen} disabled={insufficientFunds}>
        <CaseArtwork key={caseData.id} caseData={caseData} />
        <h3 className="line-clamp-2 text-[1.7rem] font-bold leading-tight tracking-tight text-white sm:text-[2rem]">
          {caseData.name}
        </h3>
        <dl className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-4">
          <dt className="text-sm text-slate-400">
            Осталось {remaining} из {caseData.maxSupply}
          </dt>
          <dd className={`text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${insufficientFunds ? 'text-rose-300' : 'text-white'}`}>
            {fmt(caseData.price)} ₽
          </dd>
        </dl>
      </button>
    </motion.article>
  );
}
