import { useState } from 'react';
import { motion } from 'framer-motion';
import CaseIllustration from '../components/CaseIllustration';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';
import useSound, { SOUNDS } from '../hooks/useSound';

export default function CaseDetail({ chosen, pending, onBack, onOpen }) {
  const playDrop = useSound(SOUNDS.drop);
  const [spin, setSpin] = useState(null);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState('');
  const running = Boolean(spin && !finished);
  const totalWeight = chosen.skins.reduce((sum, skin) => sum + 1 / skin.chance, 0);

  async function start() {
    if (pending || running) return;
    setError('');
    try {
      const result = await onOpen(chosen.id);
      if (!result) return;
      setFinished(false);
      setSpin(previous => ({ id: (previous?.id ?? 0) + 1, skin: result.skin }));
      if (result.inventoryStale) {
        setError('Кейс открыт. Для обновления коллекции перезагрузите страницу.');
      }
    } catch (failure) {
      setError(failure.message?.replace(/\bBC\b/g, '₽') || 'Не удалось открыть кейс.');
    }
  }

  return <motion.div {...rise}>
    <button className="ghost mb-4" onClick={onBack}>← К кейсам</button>
    <section className="glass mb-5 p-6 text-center">
      <CaseIllustration caseData={chosen} large />
      <h1 className="text-3xl font-black">{chosen.name}</h1>
    </section>
    <RouletteLane pool={chosen.skins} skin={spin?.skin} active={Boolean(spin)} resetKey={spin?.id}
      onComplete={() => { setFinished(true); playDrop(); }} />
    <div className="my-4 text-center">
      <button className="cta" onClick={start} disabled={pending || running}>
        {pending ? 'Открываем кейс…' : running ? 'Прокрутка…' : `Открыть кейс (${fmt(chosen.price)} ₽)`}
      </button>
      {error && <p className="mt-3 text-sm text-rose-300" role="alert">{error}</p>}
    </div>
    {finished && <motion.div {...rise} className="glass p-5 text-center" aria-live="polite">
      <strong>{[spin.skin.gun, spin.skin.name].filter(Boolean).join(' | ')}</strong>
    </motion.div>}
    <h2 className="my-6 text-2xl font-black">Содержимое кейса</h2>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {chosen.skins.map(skin => <div key={skin.id}><SkinTile skin={skin} />
        <p className="caption mt-2 text-center">{((1 / skin.chance) / totalWeight).toLocaleString('ru-RU', { style: 'percent', maximumFractionDigits: 2 })}</p></div>)}
    </div>
  </motion.div>;
}
