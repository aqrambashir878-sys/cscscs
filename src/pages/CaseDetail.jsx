import { useState } from 'react';
import { motion } from 'framer-motion';
import CaseIllustration from '../components/CaseIllustration';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';
import { getRandomSkin } from '../utils/random';

export default function CaseDetail({ chosen, opened, onBack, onOpen }) {
  const [spin, setSpin] = useState(null);
  const [finished, setFinished] = useState(false);
  const running = Boolean(spin && !finished);
  const remaining = Math.max(0, chosen.maxSupply - opened);
  const totalWeight = chosen.skins.reduce((sum, skin) => sum + 1 / skin.chance, 0);

  function start() {
    if (running || !remaining) return;
    const skin = getRandomSkin(chosen.skins);
    onOpen();
    setFinished(false);
    setSpin(previous => ({ id: (previous?.id ?? 0) + 1, skin }));
  }

  return <motion.div {...rise}>
    <button className="ghost mb-4" onClick={onBack}>← К кейсам</button>
    <section className="glass p-6 mb-5 text-center">
      <CaseIllustration caseData={chosen} large />
      <h1 className="text-3xl font-black">{chosen.name}</h1>
      <p className="caption mt-2">{fmt(chosen.price)} BC · условная цена · осталось {remaining} из {chosen.maxSupply}</p>
    </section>
    <RouletteLane pool={chosen.skins} skin={spin?.skin} active={Boolean(spin)} resetKey={spin?.id}
      onComplete={() => setFinished(true)} />
    <div className="my-4 text-center">
      <button className="cta" onClick={start} disabled={running || remaining === 0}>
        {running ? 'Прокрутка…' : remaining === 0 ? 'Кейсы закончились' : 'Бесплатный предпросмотр'}
      </button>
    </div>
    {finished && <motion.div {...rise} className="glass text-center p-5" aria-live="polite">
      <strong>{spin.skin.gun} | {spin.skin.name}</strong>
      <p className="caption mt-2">Результат предпросмотра</p>
    </motion.div>}
    <h2 className="text-2xl font-black my-6">Содержимое кейса</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {chosen.skins.map(skin => <div key={skin.id}><SkinTile skin={skin} />
        <p className="caption mt-2 text-center">{((1 / skin.chance) / totalWeight).toLocaleString('ru-RU', { style: 'percent', maximumFractionDigits: 2 })}</p></div>)}
    </div>
  </motion.div>;
}
