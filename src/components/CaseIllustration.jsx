import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function CaseIllustration({ caseData, large = false }) {
  const [failedImage, setFailedImage] = useState(null);
  const reducedMotion = useReducedMotion();
  const missing = failedImage === caseData.caseImage;

  return (
    <motion.div
      className={`relative isolate mx-auto grid place-items-center ${large ? 'h-56 max-w-sm' : 'h-44'}`}
      style={{ '--case-glow': caseData.color }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={{ type: 'tween', duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-x-7 bottom-4 h-10 rounded-full bg-[var(--case-glow)] opacity-30 blur-2xl" />
      {missing ? (
        <div className="relative grid h-3/4 w-4/5 max-w-64 place-items-center rounded-2xl border border-white/10 bg-slate-950/40"
          style={{ backgroundImage: 'radial-gradient(ellipse at bottom, color-mix(in srgb, var(--case-glow) 23%, transparent), transparent 70%)' }}>
          <span className="text-xs text-slate-300">Арт кейса в подготовке</span>
        </div>
      ) : (
        <img
          key={caseData.caseImage}
          src={caseData.caseImage}
          alt=""
          decoding="async"
          onError={() => setFailedImage(caseData.caseImage)}
          className="relative block h-full min-h-0 w-full max-w-[90%] object-contain object-center p-2"
          style={{ filter: 'drop-shadow(0 10px 24px color-mix(in srgb, var(--case-glow) 65%, transparent))' }}
        />
      )}
    </motion.div>
  );
}
