import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CaseIllustration from '../components/CaseIllustration';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

const CASE_SPIN_SECONDS = 4.82;

export default function CaseDetail({ chosen, pending, balance, onBack, onOpen }) {
  const opening = useRef(null);
  const sequence = useRef(0);
  const [spin, setSpin] = useState(null);
  const [error, setError] = useState('');
  const finished = Boolean(spin?.finished);
  const running = Boolean(spin && !finished);
  const insufficientFunds = Number.isFinite(balance) && chosen.price > balance;
  const totalWeight = chosen.skins.reduce((sum, skin) => sum + 1 / skin.chance, 0);

  useEffect(() => () => { opening.current = null; }, []);

  async function start() {
    if (pending || insufficientFunds || opening.current !== null) return;
    const id = ++sequence.current;
    opening.current = id;
    setError('');
    setSpin({ id, skin: null, finished: false });
    try {
      const result = await onOpen(chosen.id);
      if (opening.current !== id) return;
      if (!result) {
        opening.current = null;
        setSpin(null);
        return;
      }
      setSpin({ id, skin: result.skin, finished: false });
      if (result.inventoryStale) {
        setError('Кейс открыт. Для обновления коллекции перезагрузите страницу.');
      }
    } catch (failure) {
      if (opening.current !== id) return;
      opening.current = null;
      setSpin(null);
      setError(failure.message?.replace(/\bBC\b/g, '₽') || 'Не удалось открыть кейс.');
    }
  }

  function finishVisual() {
    if (!spin?.skin || opening.current !== spin.id) return;
    opening.current = null;
    setSpin(current => current?.id === spin.id ? { ...current, finished: true } : current);
  }

  return <motion.div {...rise}>
    <button className="ghost mb-4" onClick={onBack}>← К кейсам</button>
    <section className="glass mb-5 p-6 text-center">
      <CaseIllustration caseData={chosen} large />
      <h1 className="text-3xl font-black">{chosen.name}</h1>
    </section>
    <RouletteLane pool={chosen.skins} skin={spin?.skin} active={Boolean(spin)} resetKey={spin?.id}
      awaitingResult={Boolean(spin && !spin.skin)} duration={CASE_SPIN_SECONDS} lateBrake dropSound
      onComplete={finishVisual} />
    <div className="my-4 text-center">
      <button className="cta" onClick={start} disabled={pending || running || insufficientFunds}>
        {pending ? 'Загрузка...' : running ? 'Прокрутка…' : insufficientFunds ? 'Недостаточно средств' : `Открыть кейс (${fmt(chosen.price)} ₽)`}
      </button>
      {error && <p className="mt-3 text-sm text-rose-300" role="alert">{error}</p>}
    </div>
    {finished && <motion.div {...rise} className="glass p-5 text-center" aria-live="polite">
      <strong>{[spin.skin.gun, spin.skin.name].filter(Boolean).join(' | ')}</strong>
    </motion.div>}
    <h2 className="my-6 text-2xl font-black">Содержимое кейса</h2>
    <p className="caption mb-4 max-w-3xl">
      В каталоге вес выпадения каждого предмета обратно пропорционален его значению <code>chance</code>.
      Процент рассчитывается как доля этого веса в сумме весов предметов кейса и показывается рядом с каждым предметом.
    </p>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {chosen.skins.map(skin => <div key={skin.id}><SkinTile skin={skin} />
        <p className="caption mt-2 text-center">{((1 / skin.chance) / totalWeight).toLocaleString('ru-RU', { style: 'percent', maximumFractionDigits: 2 })}</p></div>)}
    </div>
  </motion.div>;
}
