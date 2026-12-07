import { useEffect, useState } from 'react';
import { SKINS } from '../data';
import { getRandomSkin } from '../utils/random';

const NAMES = ['SnowFox', 'IcePixel', 'WinterWolf', 'PolarByte', 'FrostBot'];

function sample(id) {
  return { id, name: NAMES[Math.floor(Math.random() * NAMES.length)], skin: getRandomSkin(SKINS) };
}

export default function useLiveDrops(paused) {
  const [drops, setDrops] = useState(() => Array.from({ length: 10 }, (_, index) => sample(index)));
  useEffect(() => {
    if (paused) return;
    let timer;
    function schedule() {
      timer = setTimeout(() => {
        const drop = sample(Date.now());
        setDrops(previous => [...previous.slice(-9), drop]);
        schedule();
      }, 5000 + Math.random() * 5000);
    }
    schedule();
    return () => clearTimeout(timer);
  }, [paused]);
  return drops;
}
