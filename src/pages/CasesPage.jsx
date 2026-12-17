import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { CASES, CATEGORIES } from '../data';
import CaseCard from '../components/CaseCard';

const SECTIONS = [
  { key: 'budget', title: 'Бюджетный сегмент' },
  { key: 'mid', title: 'Средний сегмент' },
  { key: 'high', title: 'Высокий сегмент' },
  { key: 'vip', title: 'VIP и Хайроллер-сегмент' },
  { key: 'winter', title: 'Зимние' },
  { key: 'exclusive', title: 'Эксклюзивные' },
  { key: 'knife', title: 'Ножевые' },
  { key: 'premium', title: 'Премиум' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: 'tween', duration: 0.36, ease: [0.22, 1, 0.36, 1] } },
};

function Grid({ list, cardProps }) {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className="grid w-full auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
    >
      {list.map(item => (
          <motion.li
            key={item.id}
            variants={itemAnim}
            className="h-full min-w-0"
          >
            <CaseCard {...cardProps(item)} />
          </motion.li>
      ))}
    </motion.ul>
  );
}

export default function CasesPage({ cardProps }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const filters = [['all', 'Все'], ...Object.entries(CATEGORIES), ['favorites', 'Избранное']];

  const matches = item => item.name.toLowerCase().includes(query.trim().toLowerCase());

  const items = CASES.filter(item => {
    const inCategory = category === 'all' || item.category === category
      || (category === 'favorites' && cardProps(item).isFavorite);
    return inCategory && matches(item);
  });

  const showSections = category === 'all' && !query.trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
    >
      <section className="glass p-7 mb-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Каталог кейсов</h1>
        <p className="caption mt-3">Кейсы открываются за игровые баллы (₽).</p>
      </section>

      <div className="relative mb-4">
        <div
          className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(90deg,transparent,black_1rem,black_calc(100%_-_1rem),transparent)]"
          aria-label="Категории кейсов"
        >
          {filters.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCategory(id)}
              aria-pressed={category === id}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${category === id
                ? 'border-cyan-300/70 bg-cyan-300/15 text-cyan-100 shadow-[0_0_18px_rgba(103,232,249,0.12)]'
                : 'ghost text-slate-300 hover:border-cyan-200/40 hover:text-white'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mb-6">
        <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          aria-label="Поиск кейса"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Поиск кейса"
          className="ghost w-full pl-11"
        />
      </div>

      {showSections ? (
        <div className="space-y-12">
          {SECTIONS.map(({ key, title }) => {
            const list = CASES.filter(c => c.category === key && matches(c));
            if (!list.length) return null;
            return (
              <section key={key} aria-label={title}>
                <header className="mb-6 text-center">
                  <div className="flex items-center gap-4">
                    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-500/60" />
                    <h2 className="text-sm font-medium uppercase tracking-[0.28em] text-slate-300">{title}</h2>
                    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-500/60" />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">Предметов — {list.length}</p>
                </header>
                <Grid list={list} cardProps={cardProps} />
              </section>
            );
          })}
        </div>
      ) : items.length ? (
        <Grid list={items} cardProps={cardProps} />
      ) : (
        <section className="glass flex flex-col items-center gap-4 p-8 text-center" aria-live="polite">
          <p className="text-sm text-slate-300">Ничего не найдено</p>
          <button
            type="button"
            className="ghost text-sm"
            onClick={() => { setQuery(''); setCategory('all'); }}
          >
            Сбросить фильтры
          </button>
        </section>
      )}
    </motion.div>
  );
}
