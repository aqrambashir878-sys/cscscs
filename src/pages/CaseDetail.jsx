import { useState } from 'react';
import { motion } from 'framer-motion';
import CaseIllustration from '../components/CaseIllustration';
import RouletteLane from '../components/RouletteLane';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';
import { getRandomSkin } from '../utils/random';

export default function CaseDetail({ chosen, opened, gifts, collection, onBack, onOpen, addSkin }) {
  const [spin, setSpin] = useState(null);
  const [finished, setFinished] = useState(false);
  const running = Boolean(spin && !finished);
  const remaining = Math.max(0, chosen.maxSupply - opened);
  const totalWeight = chosen.skins.reduce((sum, skin) => sum + 1 / skin.chance, 0);

  function start() {
    if (running || (!remaining && !gifts)) return;
    const skin = getRandomSkin(chosen.skins);
    if (!onOpen(chosen.id, skin.id)) return;
    setFinished(false);
    setSpin(previous => ({ id: (previous?.id ?? 0) + 1, skin }));
  }

  return <motion.div {...rise}>
    <button className="ghost mb-4" onClick={onBack}>← К кейсам</button>
    <section className="glass p-6 mb-5 text-center">
      <CaseIllustration caseData={chosen} large />
      <h1 className="text-3xl font-black">{chosen.name}</h1>
      <p className="caption mt-2">{fmt(chosen.price)} BC · условная цена · осталось {remaining} из {chosen.maxSupply}</p>
      {gifts > 0 && <p className="mt-2 text-sm text-cyan-200">Подарочные кейсы «{chosen.name}» в профиле: {gifts}</p>}
    </section>
    <RouletteLane pool={chosen.skins} skin={spin?.skin} active={Boolean(spin)} resetKey={spin?.id}
      onComplete={() => setFinished(true)} />
    <div className="my-4 text-center">
      <button className="cta" onClick={start} disabled={running || (remaining === 0 && !gifts)}>
        {running ? 'Прокрутка…' : gifts > 0 ? 'Открыть подарочный кейс' : remaining === 0 ? 'Кейсы закончились' : 'Бесплатный предпросмотр'}
      </button>
    </div>
    {finished && <motion.div {...rise} className="glass text-center p-5" aria-live="polite">
      <strong>{spin.skin.gun} | {spin.skin.name}</strong>
      <div><button className="ghost mt-3" onClick={() => addSkin(spin.skin.id)}
        disabled={collection.includes(spin.skin.id)}>{collection.includes(spin.skin.id) ? 'Уже в коллекции' : 'Добавить в коллекцию'}</button></div>
    </motion.div>}
    <h2 className="text-2xl font-black my-6">Содержимое кейса</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {chosen.skins.map(skin => <div key={skin.id}><SkinTile skin={skin} />
        <p className="caption mt-2 text-center">{((1 / skin.chance) / totalWeight).toLocaleString('ru-RU', { style: 'percent', maximumFractionDigits: 2 })}</p></div>)}
    </div>
  </motion.div>;
}
