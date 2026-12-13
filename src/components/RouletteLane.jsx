import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SkinTile from './SkinTile';
import useSound, { SOUNDS } from '../hooks/useSound';

const STOP = 26;
const FAST_STOP = 46;
const STRIDE = 140;
const DURATION = 3.2;
const MIN_TICK_INTERVAL_MS = 30;

export default function RouletteLane({ skin, active, resetKey, pool, label, onComplete, sound = true,
  awaitingResult = false, duration = DURATION, lateBrake = false, dropSound = false,
}) {
  const viewport = useRef(null);
  const [width, setWidth] = useState(0);
  const reduced = useReducedMotion();
  const playTick = useSound(SOUNDS.tick, { clone: true, volume: 0.5 });
  const playDrop = useSound(SOUNDS.drop, { volume: 1 });
  const stopTick = useRef(null);
  const stopDrop = useRef(null);
  useEffect(() => () => {
    stopTick.current?.();
    stopTick.current = null;
    stopDrop.current?.();
    stopDrop.current = null;
  }, [resetKey]);
  const position = useRef({ key: resetKey, x: 0 });
  const progress = useRef({ key: resetKey, step: 0, lastTickAt: -Infinity, finished: false });

  function playback() {
    if (progress.current.key !== resetKey) progress.current = { key: resetKey, step: 0, lastTickAt: -Infinity, finished: false };
    return progress.current;
  }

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
  const target = active && !awaitingResult ? width / 2 - (stop * STRIDE + 65) : 0;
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
    <div ref={viewport} className="reel relative overflow-hidden rounded-xl border border-cyan-100/15 bg-[#081321]">
      <div aria-hidden className="absolute z-10 inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-cyan-200 shadow-ice" />
      <motion.div aria-hidden key={resetKey}
        initial={{ x: 0 }}
        animate={{ x: preRoll ? [0, -pool.length * STRIDE] : landingFrames }}
        transition={movement}
        onUpdate={({ x }) => {
          if (typeof x !== 'number') return;
          position.current = { key: resetKey, x };
          if (!active || reduced || !sound) return;
          const state = playback();
          const step = Math.floor(Math.abs(x) / STRIDE);
          if (state.finished || step === state.step) return;
          state.step = step;
          const now = performance.now();
          if (now - state.lastTickAt < MIN_TICK_INTERVAL_MS) return;
          state.lastTickAt = now;
          stopTick.current?.();
          stopTick.current = playTick();
        }}
        onAnimationComplete={() => {
          const state = playback();
          if (!active || awaitingResult || state.finished) return;
          state.finished = true;
          stopTick.current?.();
          stopTick.current = null;
          if (sound && dropSound) stopDrop.current = playDrop();
          onComplete();
        }}
        className="py-3 flex gap-[10px]">
        {cells.map((item, index) => <SkinTile key={index} skin={item} compact />)}
      </motion.div>
    </div>
  </div>;
}
