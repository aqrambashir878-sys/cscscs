import { useState } from 'react';
import { motion } from 'framer-motion';
import { Diamond, Gem, Gift, UserRound } from 'lucide-react';
import { SKINS } from '../data';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

export default function ProfilePage({ profile, setName, redeem, giftName, openGift }) {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const { name, bc, tokens, collection, gifts, promoUsed } = profile;
  function submit(event) {
    event.preventDefault();
    if (code.trim().toUpperCase() !== 'FROST') {
      setMessage('Промокод не найден.');
      return;
    }
    if (promoUsed) {
      setMessage('FROST уже использован.');
      return;
    }
    redeem();
    setCode('');
    setMessage('Начислено 500 BC.');
  }

  return <motion.div {...rise}>
    <section className="glass p-7">
      <h1 className="text-3xl font-black flex items-center gap-3"><UserRound /> Мой профиль</h1>
      <label className="block caption mt-6 mb-2" htmlFor="nickname">Никнейм</label>
      <input id="nickname" maxLength={24} value={name} onChange={event => setName(event.target.value)} className="ghost w-full max-w-sm" />
      <div className="flex flex-wrap gap-5 mt-5 text-sm font-bold">
        <span className="flex items-center gap-2"><Diamond size={17} className="text-sky-300" /> {fmt(bc)} BC</span>
        <span className="flex items-center gap-2"><Gem size={17} className="text-token" /> {fmt(tokens)} Tokens</span>
        {gifts > 0 && <button className="ghost flex items-center gap-2" onClick={openGift}><Gift size={17} /> {giftName} × {gifts}</button>}
      </div>
      <form className="mt-6 border-t border-white/10 pt-5" onSubmit={submit}>
        <label className="block mb-2 font-semibold" htmlFor="promo">Промокод</label>
        <div className="flex flex-wrap gap-2">
          <input id="promo" value={code} maxLength={32} onChange={event => setCode(event.target.value)} className="ghost" />
          <button type="submit" className="cta" disabled={code.trim().length === 0}>Применить</button>
        </div>
        <p role="status" className="caption mt-2">{message || (promoUsed ? 'FROST уже использован.' : '')}</p>
      </form>
    </section>
    <h2 className="text-2xl font-black my-6">Коллекция · {collection.length}</h2>
    {collection.length ? <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {SKINS.filter(skin => collection.includes(skin.id)).map(skin => <SkinTile key={skin.id} skin={skin} />)}
    </div> : <p className="glass p-5 caption">Коллекция пока пуста.</p>}
  </motion.div>;
}
