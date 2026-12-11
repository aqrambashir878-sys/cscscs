import { motion } from 'framer-motion';
import { rise } from '../utils/format';

export default function ProfileSkeleton() {
  return (
    <motion.section {...rise} className="w-full space-y-3" role="status" aria-busy="true">
      <p className="caption">Загружаем профиль…</p>
      <div aria-hidden="true" className="space-y-5 motion-safe:animate-pulse">
        <div className="glass flex items-center gap-4 p-6">
          <div className="h-14 w-14 shrink-0 rounded-full bg-slate-400/20" />
          <div className="flex-1 space-y-3">
            <div className="h-5 w-3/5 max-w-48 rounded bg-slate-400/20" />
            <div className="h-3 w-2/5 max-w-28 rounded bg-slate-400/15" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[0, 1, 2, 3].map(tile => (
            <div key={tile} className="glass space-y-3 p-3">
              <div className="h-20 rounded-lg bg-slate-400/15" />
              <div className="h-3 w-3/4 rounded bg-slate-400/20" />
              <div className="h-2 w-1/2 rounded bg-slate-400/15" />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
