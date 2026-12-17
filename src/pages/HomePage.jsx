import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Snowflake, Search, Gem, Swords, ShieldCheck } from 'lucide-react';
import CaseCard from '../components/CaseCard';
import { CASES } from '../data';
import { rise } from '../utils/format';

export default function HomePage({ onNavigate, cardProps, onCase }) {
  const [query, setQuery] = useState('');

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
        <p className="mt-4 text-slate-200">Коллекции CS2, ежедневные опросы и дуэли 1 на 1.</p>
        
        <div className="relative mt-6 max-w-md">
          <Search size={18} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            aria-label="Найти кейс"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Найти кейс..."
            className="ghost w-full pl-10 pr-4"
          />
          {query.trim() && found.length === 0 && (
            <p role="status" className="absolute z-30 mt-2 w-full rounded-xl border border-cyan-100/10 bg-[#0c1726] px-4 py-3 text-sm text-slate-400">
              Ничего не найдено
            </p>
          )}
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

    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-black">Популярные кейсы</h2>
        <button className="flex items-center gap-2 text-sm text-cyan-200" onClick={() => onNavigate('cases')}>
          Все кейсы <ArrowRight size={16} />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CASES.slice(0, 6).map(item => <CaseCard key={item.id} {...cardProps(item)} />)}
      </div>
    </section>
  </motion.div>;
}
