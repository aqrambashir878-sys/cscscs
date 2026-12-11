import { motion } from 'framer-motion';
import { Diamond, Gem, UserRound } from 'lucide-react';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

export default function ProfilePage({ profile }) {
  const { name, bc, tokens, inventory } = profile;

  return (
    <motion.div {...rise}>
      <section className="glass p-7">
        <h1 className="flex items-center gap-3 text-3xl font-black"><UserRound /> Мой профиль</h1>
        <p className="mt-6 text-lg font-semibold">{name}</p>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-bold">
          <span className="flex items-center gap-2" title="Игровой баланс"><Diamond size={17} className="text-sky-300" /> {bc == null ? '—' : fmt(bc)} ₽</span>
          <span className="flex items-center gap-2"><Gem size={17} className="text-token" /> {tokens == null ? '—' : fmt(tokens)} Tokens</span>
        </div>
      </section>
      <h2 className="my-6 text-2xl font-black">Коллекция · {inventory.length}</h2>
      {inventory.length > 0 ? <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {inventory.map(item => <SkinTile key={item.id} skin={item.skin} />)}
      </div> : <p className="glass caption p-5">Коллекция пока пуста</p>}
    </motion.div>
  );
}
