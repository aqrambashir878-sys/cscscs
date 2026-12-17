import { useCallback, useEffect, useRef } from 'react';

export const SOUNDS = {
  scroll: '/assets/sounds/scroll.mp3',
  prize: '/assets/sounds/prize.mp3',
  tick: '/assets/sounds/tick.mp3',
  drop: '/assets/sounds/drop.mp3',
};

// Разблокировка звука в браузере после первого взаимодействия пользователя
export function useSoundUnlock() {
  useEffect(() => {
    let unlocked = false;

    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      Object.values(SOUNDS).forEach(src => {
        try {
          const audio = new Audio(src);
          audio.volume = 0;
          const p = audio.play();
          if (p && p.then) {
            p.then(() => { audio.pause(); audio.currentTime = 0; }).catch(() => {});
          }
        } catch {}
      });
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);
}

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
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {}
      stopsRef.current.delete(stop);
    };

    stopsRef.current.add(stop);
    return stop;
  }, [src, clone, volume]);
}
