import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Gift } from 'lucide-react';
import Modal from './Modal';
import { dayKey } from '../utils/format';

const prizes = [
  { title: 'Промокод', label: 'Код', weight: 28, color: '#315f7d' },
  { title: 'P250 · Sand Dune', label: 'P250', detail: '15 игровых баллов', weight: 23, color: '#39616c' },
  { title: 'MP9 · Slide', label: 'MP9', detail: '20 игровых баллов', weight: 22, color: '#3d557b' },
  { title: '50 игровых баллов', label: '+50', weight: 10, color: '#30636a' },
  { title: '100 игровых баллов', label: '+100', weight: 4, color: '#4b4d79' },
  { title: 'AK-47 · Redline', label: 'AK-47', detail: '100 игровых баллов', weight: 1, color: '#7f4d70' },
  { title: 'AWP · Asiimov', label: 'AWP', detail: '100 игровых баллов', weight: 1, color: '#805465' },
  { title: '10 Tokens', label: '10 T', weight: 11, color: '#346679' },
];

const slice = 360 / prizes.length;
const background = `conic-gradient(${prizes.map(({ color }, index) =>
  `${color} ${index * slice}deg ${(index + 1) * slice}deg`).join(', ')})`;

function storageKey(account) {
  return `bsite-demo-daily-bonus:${account}`;
}

export function readDailyBonus(account) {
  try {
    const claim = JSON.parse(localStorage.getItem(storageKey(account)));
    return claim?.date === dayKey() && Number.isInteger(claim.index) && prizes[claim.index] ? claim : null;
  } catch {
    return null;
  }
}

function rollPrize() {
  let roll = Math.random() * prizes.reduce((total, prize) => total + prize.weight, 0);
  return prizes.findIndex(prize => (roll -= prize.weight) < 0);
}

function demoCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  return 'FROST-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), byte =>
    alphabet[byte % alphabet.length]).join('');
}

export default function DailyBonusModal({ account, onClaim, onClose }) {
  const [claim, setClaim] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState('');
  const rolling = useRef(false);
  const reduceMotion = useReducedMotion();
  const prize = claim ? prizes[claim.index] : null;
  const rotation = claim ? 5 * 360 + 360 - (claim.index + 0.5) * slice : 0;

  function spin() {
    if (rolling.current) return;
    rolling.current = true;
    setError('');
    const existing = readDailyBonus(account);
    if (existing) {
      onClaim(existing);
      setClaim(existing);
      setRevealed(true);
      return;
    }

    try {
      const index = rollPrize();
      const next = { date: dayKey(), index, code: index === 0 ? demoCode() : null };
      localStorage.setItem(storageKey(account), JSON.stringify(next));
      onClaim(next);
      setClaim(next);
    } catch {
      rolling.current = false;
      setError('Не удалось сохранить бонус. Проверьте настройки хранилища браузера.');
    }
  }

  return (
    <Modal title="Ежедневный бонус" onClose={() => { if (!claim || revealed) onClose(); }}>
      <Gift size={27} className="text-amber-200" aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-black">Ежедневный бонус</h2>
      <p className="caption mt-2">Бесплатное демоколесо. Призы отображаются здесь и не начисляются на аккаунт.</p>
      <div className="relative mx-auto mt-8 aspect-square w-full max-w-[17rem]">
        <ChevronDown size={30} className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 text-amber-200 drop-shadow-md" aria-hidden="true" />
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-cyan-100/35 shadow-ice"
          style={{ background }} initial={false} animate={{ rotate: rotation }}
          transition={{ duration: reduceMotion ? 0 : 3.8, ease: [0.12, 0.65, 0.13, 1] }}
          onAnimationComplete={() => { if (claim) setRevealed(true); }}>
          {prizes.map(({ label }, index) => {
            const angle = ((index + 0.5) * slice - 90) * Math.PI / 180;
            return <span key={label} className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-bold text-white"
              style={{ left: `${50 + 34 * Math.cos(angle)}%`, top: `${50 + 34 * Math.sin(angle)}%` }}>{label}</span>;
          })}
        </motion.div>
        <button type="button" className="cta absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full px-3 text-xs"
          onClick={spin} disabled={Boolean(claim)}>{claim && !revealed ? 'Крутится…' : 'Крутить'}</button>
      </div>
      {revealed && prize && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="status"
          className="mt-5 rounded-xl border border-emerald-300/25 bg-emerald-300/10 p-4 text-center text-emerald-100">
          <p>Ваш демоприз</p>
          <strong>{prize.title}</strong>
          {(claim.code || prize.detail) && <p className="caption mt-1">{claim.code ?? prize.detail}</p>}
        </motion.div>
      )}
      {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
    </Modal>
  );
}
