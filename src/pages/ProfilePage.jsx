import { motion } from 'framer-motion';
import { Diamond, Gem, UserRound } from 'lucide-react';
import { SKINS } from '../data';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

const skinsById = new Map(SKINS.map(skin => [skin.id, skin]));

export default function ProfilePage({ profile }) {
  const { name, bc, tokens, collection } = profile;
  const items = (collection ?? []).map(item => {
    const id = typeof item === 'object' && item !== null ? item.skinId ?? item.skin_id ?? item.id : item;
    return { id, skin: skinsById.get(id) ?? (Number.isInteger(id) ? SKINS[id] : undefined) };
  });

  return (
    <motion.div {...rise}>
      <section className="glass p-7">
        <h1 className="flex items-center gap-3 text-3xl font-black"><UserRound /> Мой профиль</h1>
        <p className="mt-6 text-lg font-semibold">{name}</p>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-bold">
          <span className="flex items-center gap-2"><Diamond size={17} className="text-sky-300" /> {bc == null ? '—' : fmt(bc)} BC</span>
          <span className="flex items-center gap-2"><Gem size={17} className="text-token" /> {tokens == null ? '—' : fmt(tokens)} Tokens</span>
        </div>
      </section>
      <h2 className="my-6 text-2xl font-black">Коллекция{collection && ` · ${collection.length}`}</h2>
      {items.length > 0 ? <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map(({ id, skin }, index) => skin
          ? <SkinTile key={`${id}-${index}`} skin={skin} />
          : <p key={`unknown-${index}`} className="glass caption p-4">Предмет вне каталога{typeof id === 'string' && ` · ${id}`}</p>)}
      </div> : <p className="glass caption p-5">{collection ? 'Коллекция пока пуста.' : 'Сервер не вернул коллекцию.'}</p>}
    </motion.div>
  );
}
