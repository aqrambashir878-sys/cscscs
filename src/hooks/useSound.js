import { useCallback, useEffect, useRef } from 'react';

export const SOUNDS = {
  tick: '/assets/sounds/tick.mp3',
  drop: '/assets/sounds/drop.mp3',
};

export default function useSound(src, { clone = false, volume = 1 } = {}) {
  const baseRef = useRef(null);
  const stopsRef = useRef(new Set());

  useEffect(() => {
    if (!src) return;
    const audio = new Audio(src);
    audio.preload = 'auto';
    audio.volume = volume;
    baseRef.current = audio;
    return () => {
      stopsRef.current.forEach(stop => stop());
      stopsRef.current.clear();
      baseRef.current = null;
    };
  }, [src, volume]);

  return useCallback(() => {
    if (!src) return () => {};
    let audio;
    try {
      audio = clone
        ? (baseRef.current ? baseRef.current.cloneNode() : new Audio(src))
        : (baseRef.current || new Audio(src));
      audio.volume = volume;
      audio.currentTime = 0;
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    } catch {
      return () => {};
    }
    const stop = () => {
      try { audio.pause(); audio.currentTime = 0; } catch {}
      stopsRef.current.delete(stop);
    };
    stopsRef.current.add(stop);
    return stop;
  }, [src, clone, volume]);
}