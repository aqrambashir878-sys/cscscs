import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock3, Snowflake, Search } from 'lucide-react';
import CaseCard from '../components/CaseCard';
import SkinTile from '../components/SkinTile';
import { CASES, SKINS } from '../data';
import { remainingTime, rise } from '../utils/format';

export default function HomePage({ onNavigate, cardProps, event, onJoin, onClaim, onCase }) {
  const [now, setNow] = useState(Date.now);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const ended = now >= event.deadline;

  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CASES.filter(c => c.name.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  return <motion.div {...rise} className="space-y-8">
    <section className="frost-hero glass">
      <Snowflake className="frost-hero-art" aria-hidden strokeWidth={.75} />
      <div className="relative max-w-xl">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight">Зима на <span className="text-cyan-200">B-SITE</span></h1>
        <p className="mt-4 text-slate-200">Зимние коллекции CS2, ежедневные вопросы и тренировочные дуэли.</p>
        
        {/* ПОИСК */}
        <div className="relative mt-6 max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Найти кейс..."
            className="ghost w-full pl-10 pr-4"
          />
          <AnimatePresence>
            {found.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
                className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-cyan-100/15 bg-[#0c1726] shadow-ice"
              >
                {found.map(item => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => { onCase(item); setQuery(''); }}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-slate-800/70"
                    >
                      <span className="font-semibold">{item.name}</span>
                      <span className="text-cyan-200 font-bold">{item.price} ₽</span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <button className="cta" onClick={() => onNavigate('cases')}>Каталог кейсов</button>
          <button className="ghost" onClick={() => onNavigate('quizzes')}>Пройти опрос</button>
        </div>
      </div>
    </section>

    <section className="glass event-panel p-6 sm:p-8 grid sm:grid-cols-[1fr_180px] gap-5 items-center">
      <div>
        <h2 className="text-2xl font-black">Розыгрыш ножа Bayonet</h2>
        <p className="caption mt-2">Демо-розыгрыш с четырьмя симулированными участниками. Приз добавляется в локальную коллекцию.</p>
        <p className="mt-4 flex items-center gap-2 font-semibold text-amber-200">
          <Clock3 size={18} /><span className="tabular-nums">{ended ? 'Событие завершилось' : remainingTime(event.deadline, now)}</span>
        </p>
        <button className="ghost mt-4" disabled={ended || event.joined} onClick={onJoin}>
          {event.joined ? 'Заявка сохранена' : ended ? 'Запись закрыта' : 'Участвовать'}
        </button>
        {ended && event.joined && <p className="caption mt-3" role="status">
          {event.won ? (event.claimed ? 'Bayonet добавлен в коллекцию.' : 'Твоя заявка победила.') : 'В демо-розыгрыше победил симулированный участник.'}
        </p>}
        {ended && event.won && !event.claimed && <button className="cta mt-3" onClick={onClaim}>Забрать Bayonet</button>}
      </div>
      <SkinTile skin={SKINS.find(skin => skin.id === 'bayonet-doppler')} />
    </section>

    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-black">Зимняя витрина</h2>
        <button className="flex items-center gap-2 text-sm text-cyan-200" onClick={() => onNavigate('cases')}>
          Все кейсы <ArrowRight size={16} />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CASES.slice(0, 3).map(item => <CaseCard key={item.id} {...cardProps(item)} />)}
      </div>
    </section>
  </motion.div>;
}