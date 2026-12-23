import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SkinTile from './SkinTile';
import useSound, { SOUNDS } from '../hooks/useSound';

const STOP = 26;
const FAST_STOP = 46;
const STRIDE = 140;
const DURATION = 4.82;

export default function RouletteLane({ skin, active, resetKey, pool, label, onComplete, sound = true,
  awaitingResult = false, duration = DURATION, lateBrake = false, dropSound = false,
  compact = false,
}) {
  const tileWidth = compact ? 96 : 130;
  const gap = compact ? 8 : 10;
  const stride = compact ? tileWidth + gap : STRIDE;
  const viewport = useRef(null);
  const [width, setWidth] = useState(0);
  const reduced = useReducedMotion();
  const playScroll = useSound(SOUNDS.scroll, { volume: 0.55 });
  const playPrize = useSound(SOUNDS.prize, { volume: 1 });
  const audio = useRef({ key: resetKey, spinning: false, finished: false, stopScroll: null, stopPrize: null });
  useEffect(() => () => {
    audio.current.stopScroll?.();
    audio.current.stopScroll = null;
    audio.current.stopPrize?.();
    audio.current.stopPrize = null;
  }, [resetKey]);
  const position = useRef({ key: resetKey, x: 0 });

  useEffect(() => {
    const state = audio.current;
    if (state.key !== resetKey) {
      state.stopScroll?.();
      state.stopPrize?.();
      state.key = resetKey;
      state.spinning = false;
      state.finished = false;
      state.stopScroll = null;
      state.stopPrize = null;
    }

    const spinning = active && !awaitingResult && sound && !reduced;
    if (spinning && !state.spinning && !state.finished) {
      state.stopScroll?.();
      state.stopScroll = playScroll();
    } else if (!spinning && state.spinning) {
      state.stopScroll?.();
      state.stopScroll = null;
    }
    state.spinning = spinning;
  }, [active, awaitingResult, resetKey, sound, reduced, playScroll]);

  useLayoutEffect(() => {
    const element = viewport.current;
    const measure = () => setWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Промежуточные плитки декоративные. Под указателем останавливается готовый результат.
  const stop = lateBrake ? FAST_STOP : STOP;
  const cells = Array.from({ length: stop + 12 }, (_, index) =>
    index === stop && skin ? skin : pool[index % pool.length]);

  const preRoll = active && awaitingResult && !reduced;
  const target = active && !awaitingResult ? width / 2 - (stop * stride + tileWidth / 2) : 0;
  const braking = lateBrake && active && !awaitingResult && !reduced;
  const landingFrames = useMemo(() => {
    if (!braking) return target;
    const start = position.current.key === resetKey ? position.current.x : 0;
    const distance = target - start;
    // Держим темп до финального отрезка, где лента резко тормозит.
    return [null, start + distance * 0.91, target];
  }, [braking, resetKey, target]);

  const movement = preRoll
    ? { duration: pool.length / 8, repeat: Infinity, ease: 'linear' }
    : braking
      ? { duration, times: [0, 0.85, 1], ease: ['linear', [0.24, 0.42, 0.55, 1]] }
      : { duration: reduced ? 0 : duration, ease: [0.12, 0.7, 0.13, 1] };

  return <div className="min-w-0">
    {label && <p className="caption mb-2">{label}</p>}
    <div ref={viewport} className={`reel ${compact ? 'reel--compact' : ''} relative overflow-hidden rounded-xl border border-cyan-100/15 bg-[#081321]`}>
      <div aria-hidden className="absolute z-10 inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-cyan-200 shadow-ice" />
      <motion.div aria-hidden key={resetKey}
        initial={{ x: 0 }}
        animate={{ x: preRoll ? [0, -pool.length * stride] : landingFrames }}
        transition={movement}
        onUpdate={({ x }) => {
          // Keep the lane position for late braking. Audio playback follows spin state.
          if (typeof x !== 'number') return;
          position.current = { key: resetKey, x };
        }}
        onAnimationComplete={() => {
          const state = audio.current;
          if (!active || awaitingResult || state.key !== resetKey || state.finished) return;
          state.finished = true;
          state.spinning = false;
          state.stopScroll?.();
          state.stopScroll = null;
          if (sound && dropSound) state.stopPrize = playPrize();
          onComplete();
        }}
        className={compact ? 'reel-track--compact flex py-1' : 'py-3 flex gap-[10px]'}
        style={compact ? { gap } : undefined}>
        {cells.map((item, index) => <SkinTile key={index} skin={item} compact reel={compact} />)}
      </motion.div>
    </div>
  </div>;
}
