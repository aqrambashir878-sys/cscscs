import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Diamond, Gem, Gift, UserRound } from 'lucide-react';
import Modal from '../components/Modal';
import DailyBonusModal, { readDailyBonus } from '../components/DailyBonusModal';
import SkinTile from '../components/SkinTile';
import { fmt, rise } from '../utils/format';

export default function ProfilePage({ profile, pending, onSell }) {
  const { id, name, bc, tokens, inventory } = profile;
  const [bonusOpen, setBonusOpen] = useState(false);
  const [bonus, setBonus] = useState(() => readDailyBonus(id));

  useEffect(() => {
    const refresh = () => setBonus(readDailyBonus(id));
    const clock = window.setInterval(refresh, 30000);
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    refresh();
    return () => {
      window.clearInterval(clock);
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [id]);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [notice, setNotice] = useState(null);

  async function sell(inventoryId) {
    if (pending) return;
    setNotice(null);
    try {
      const result = await onSell(inventoryId);
      if (result && !result.balanceUpdated) {
        setNotice({ message: 'Продажа выполнена. Перезагрузите страницу, чтобы проверить игровой баланс.' });
      }
    } catch (failure) {
      setNotice({ error: true, message: failure.message || 'Не удалось продать скин.' });
    }
  }

  return (
    <motion.div {...rise}>
      <section className="glass p-7">
        <h1 className="flex items-center gap-3 text-3xl font-black"><UserRound /> Мой профиль</h1>
        <p className="mt-6 text-lg font-semibold">{name}</p>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-bold">
          <span className="flex items-center gap-2" title="Игровой баланс"><Diamond size={17} className="text-sky-300" /> {bc == null ? '—' : fmt(bc)} ₽</span>
          <span className="flex items-center gap-2"><Gem size={17} className="text-token" /> {tokens == null ? '—' : fmt(tokens)} Tokens</span>
        </div>
        <button type="button" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-200 px-4 py-2 text-sm font-bold text-slate-950"
          disabled={Boolean(bonus)} onClick={() => setBonusOpen(true)}>
          <Gift size={17} aria-hidden="true" /> {bonus ? 'Бонус на сегодня получен' : 'Забрать ежедневный бонус'}
        </button>
      </section>
      <div className="my-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-black">Коллекция · {inventory.length}</h2>
        <button type="button" className="ghost text-sm"
          disabled={pending || inventory.length === 0} onClick={() => sell()}>Продать всё</button>
      </div>
      {notice && <p role={notice.error ? 'alert' : 'status'}
        className={`mb-4 text-sm ${notice.error ? 'text-rose-300' : 'text-slate-300'}`}>{notice.message}</p>}
      {inventory.length > 0 ? <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {inventory.map((item, index) => (
          <article key={item.id ?? `missing-id-${index}`} className="min-w-0">
            <SkinTile skin={item.skin} />
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className="ghost flex-1 px-2 text-xs"
                disabled={pending || item.id == null} onClick={() => sell(item.id)}>Продать</button>
              <button type="button" className="ghost flex-1 px-2 text-xs"
                onClick={() => setWithdrawOpen(true)}>Вывести</button>
            </div>
          </article>
        ))}
      </div> : <p className="glass caption p-5">Коллекция пока пуста</p>}

      <AnimatePresence>
        {bonusOpen && <DailyBonusModal key="bonus" account={id} onClaim={setBonus} onClose={() => setBonusOpen(false)} />}
        {withdrawOpen && <Modal title="Вывод скинов" onClose={() => setWithdrawOpen(false)}>
          <h2 className="text-xl font-black">Вывод скинов временно недоступен</h2>
          <button type="button" className="ghost mt-5" onClick={() => setWithdrawOpen(false)}>Понятно</button>
        </Modal>}
      </AnimatePresence>
    </motion.div>
  );
}
