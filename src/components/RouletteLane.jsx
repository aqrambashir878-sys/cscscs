import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SkinTile from './SkinTile';

const STOP = 26;
const STRIDE = 140;
const DURATION = 3.2;

export default function RouletteLane({ skin, active, resetKey, pool, label, onComplete }) {
  const viewport = useRef(null);
  const [width, setWidth] = useState(0);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = viewport.current;
    const measure = () => setWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Промежуточные плитки декоративные. Под указателем останавливается готовый результат.
  const cells = Array.from({ length: 38 }, (_, index) =>
    index === STOP && skin ? skin : pool[index % pool.length]);

  return <div className="min-w-0">
    {label && <p className="caption mb-2">{label}</p>}
    <div ref={viewport} className="reel relative overflow-hidden rounded-xl border border-cyan-100/15 bg-[#081321]">
      <div aria-hidden className="absolute z-10 inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-cyan-200 shadow-ice" />
      <motion.div aria-hidden key={resetKey} initial={{ x: 0 }}
        animate={{ x: active ? width / 2 - (STOP * STRIDE + 65) : 0 }}
        transition={{ duration: reduced ? 0 : DURATION, ease: [.12, .7, .13, 1] }}
        onAnimationComplete={() => { if (active) onComplete(); }}
        className="py-3 flex gap-[10px]">
        {cells.map((item, index) => <SkinTile key={index} skin={item} compact />)}
      </motion.div>
    </div>
  </div>;
}
