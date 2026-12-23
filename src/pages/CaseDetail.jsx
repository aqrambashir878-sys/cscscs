import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, PackageOpen } from 'lucide-react';
import CaseIllustration from '../components/CaseIllustration';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

const CASE_SPIN_SECONDS = 4.82;
const OPEN_COUNTS = [1, 3, 5, 10];

export default function CaseDetail({ chosen, pending, balance, onBack, onOpen }) {
  const opening = useRef(null);
  const sequence = useRef(0);
  const [spin, setSpin] = useState(null);
  const [count, setCount] = useState(1);
  const [batch, setBatch] = useState(null);
  const [error, setError] = useState('');
  const reduced = useReducedMotion();
  const finished = Boolean(spin?.finished);
  const running = Boolean(spin && !finished || batch?.loading);
  const totalPrice = chosen.price * count;
  const insufficientFunds = Number.isFinite(balance) && totalPrice > balance;
  const totalWeight = chosen.skins.reduce((sum, skin) => sum + 1 / skin.chance, 0);

  useEffect(() => () => { opening.current = null; }, []);

  async function start() {
    if (pending || insufficientFunds || opening.current !== null) return;
    const id = ++sequence.current;
    opening.current = id;
    setError('');
    setSpin(count === 1 ? { id, skin: null, finished: false } : null);
    setBatch(count > 1 ? { id, loading: true, requested: count, skins: [] } : null);
    try {
      const result = await onOpen(chosen.id, count);
      if (opening.current !== id) return;
      if (!result) {
        opening.current = null;
        setSpin(null);
        setBatch(null);
        return;
      }
      const skins = result.skins ?? (result.skin ? [result.skin] : []);
      if (count === 1 && skins.length === 1) {
        setSpin({ id, skin: skins[0], finished: false });
      } else {
        opening.current = null;
        setSpin(null);
        setBatch({ id, loading: false, requested: count, skins });
      }
      setError([result.warning, result.inventoryStale && 'Предметы получены. Не удалось обновить коллекцию: перезагрузите страницу перед следующим открытием.'].filter(Boolean).join(' '));
    } catch (failure) {
      if (opening.current !== id) return;
      opening.current = null;
      setSpin(null);
      setBatch(null);
      setError(failure.message?.replace(/\bBC\b/g, '₽') || 'Не удалось открыть кейс.');
    }
  }

  function finishVisual() {
    if (!spin?.skin || opening.current !== spin.id) return;
    opening.current = null;
    setSpin(current => current?.id === spin.id ? { ...current, finished: true } : current);
  }

  return <motion.div {...rise} className="case-detail">
    <button type="button" className="ghost mb-4 inline-flex items-center gap-2" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" />К кейсам</button>
    <section className="case-detail-summary glass" aria-labelledby="case-title" style={{ '--case-color': chosen.color }}>
      <div className="case-detail-art mx-auto w-full max-w-xs">
        <div className="case-detail-glow" aria-hidden="true" />
        <CaseIllustration caseData={chosen} />
      </div>
      <div className="case-detail-controls">
        <p className="caption mb-2">Коллекция B-SITE</p>
        <h1 id="case-title" className="text-2xl font-bold sm:text-3xl">{chosen.name}</h1>
        <p className="case-unit-price"><strong>{fmt(chosen.price)} ₽</strong><span>за один кейс · игровые баллы</span></p>
        <fieldset className="case-open-count" disabled={pending || running}>
          <legend>Количество кейсов</legend>
          <div className="case-count-options">{OPEN_COUNTS.map(value => <label key={value} className="case-count-option">
            <input type="radio" name={`case-count-${chosen.id}`} value={value} checked={count === value} onChange={() => {
              setCount(value); setSpin(null); setBatch(null); setError('');
            }} />
            <span>×{value}</span>
          </label>)}</div>
        </fieldset>
        <button type="button" className="cta case-open-button" onClick={start} disabled={pending || running || insufficientFunds}>
          <PackageOpen size={18} aria-hidden="true" />
          {pending || batch?.loading ? 'Открываем…' : running ? 'Прокрутка…' : insufficientFunds ? `Нужно ${fmt(totalPrice)} ₽` : `Открыть ${count === 1 ? 'кейс' : `${count} ${count === 3 ? 'кейса' : 'кейсов'}`} · ${fmt(totalPrice)} ₽`}
        </button>
        <p className="caption mt-3">{count === 1 ? 'Один кейс — с анимацией рулетки.' : `${count} кейсов одним запросом — результат сразу в сетке.`}</p>
      </div>
    </section>
    {error && <p className="case-open-error" role="alert">{error}</p>}
    {count === 1 && !batch && <RouletteLane pool={chosen.skins} skin={spin?.skin} active={Boolean(spin)} resetKey={spin?.id}
      awaitingResult={Boolean(spin && !spin.skin)} duration={CASE_SPIN_SECONDS} lateBrake dropSound
      onComplete={finishVisual} />}
    {batch && <section className="case-batch-results glass" aria-labelledby="case-results-title" aria-busy={batch.loading}>
      <div role="status"><h2 id="case-results-title" className="text-lg font-bold">{batch.loading ? 'Открываем кейсы…' : `Получено предметов: ${batch.skins.length} из ${batch.requested}`}</h2>
        <p className="caption mt-1">{batch.loading ? 'Ожидаем результат сервера.' : 'Результаты открытия. Коллекция и баланс запрашиваются с сервера.'}</p></div>
      {!batch.loading && <motion.ul initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ type: 'tween', duration: reduced ? 0 : .2 }} className="case-result-grid" aria-label="Выпавшие предметы">
        {batch.skins.map((skin, index) => <li key={`${batch.id}-${index}`} className="min-w-0"><SkinTile skin={skin} /></li>)}
      </motion.ul>}
    </section>}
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
