import { useCallback, useEffect } from 'react';

export const SOUNDS = {
  tick: '/assets/sounds/tick.mp3',
  drop: '/assets/sounds/drop.mp3',
  win: '/assets/sounds/fanfare.mp3',
};

const tracks = new Map();
let activated = false;

function getTrack(url) {
  if (!tracks.has(url)) {
    const track = new Audio(url);
    track.volume = 0.3;
    tracks.set(url, track);
  }
  return tracks.get(url);
}

export function useSoundUnlock() {
  useEffect(() => {
    if (activated) return;

    function unlock() {
      if (activated) return;
      activated = true;
      for (const url of Object.values(SOUNDS)) {
        const track = getTrack(url);
        track.muted = true;
        track.play().then(() => {
          if (track.muted) track.pause();
        }).catch(() => {});
      }
    }

    window.addEventListener('pointerup', unlock, { capture: true, once: true });
    window.addEventListener('keydown', unlock, { capture: true, once: true });
    return () => {
      window.removeEventListener('pointerup', unlock, true);
      window.removeEventListener('keydown', unlock, true);
    };
  }, []);
}

export default function useSound(url, { clone = false, volume = 0.3 } = {}) {
  return useCallback(() => {
    if (!activated) return;
    const track = getTrack(url);
    if (track.error) return;
    function playTrack() {
      track.muted = false;
      track.volume = volume;
      track.currentTime = 0;
      void track.play().catch(() => {});
    }

    if (!clone) {
      playTrack();
      return () => track.pause();
    }

    const voice = track.cloneNode();
    voice.muted = false;
    voice.volume = volume;
    let stopped = false;
    let usingOriginal = false;
    void voice.play().catch(() => {
      if (stopped || track.error) return;
      usingOriginal = true;
      playTrack();
    });

    return () => {
      stopped = true;
      voice.pause();
      if (usingOriginal) track.pause();
    };
  }, [url, clone, volume]);
}
