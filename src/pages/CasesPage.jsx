import { useState } from 'react';
import { motion } from 'framer-motion';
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

const WIDTHS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'tween', duration: 0.34, ease: [0.22, 1, 0.36, 1] } },
};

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

  return <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
    <section className="glass p-7 mb-6">
      <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">Каталог кейсов</h1>
      <p className="caption mt-3">Кейсы открываются за игровые баллы (₽).</p>
    </section>

    <div className="flex gap-2 overflow-x-auto pb-2 mb-4" aria-label="Категории кейсов">
      {filters.map(([id, label]) => <button key={id} type="button" onClick={() => setCategory(id)}
        aria-pressed={category === id} className={`ghost shrink-0 ${category === id ? 'filter-active' : ''}`}>{label}</button>)}
    </div>

    <input type="search" aria-label="Поиск кейса" value={query} onChange={event => setQuery(event.target.value)}
      placeholder="Поиск кейса" className="ghost w-full mb-6" />

    {showSections ? (
      <div className="space-y-12">
        {SECTIONS.map(({ key, title }) => {
          const list = CASES.filter(c => c.category === key && matches(c));
          if (!list.length) return null;
          return (
            <motion.section key={key} variants={container} initial="hidden" animate="show" aria-label={title}>
              <header className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
                <span className="text-sm tabular-nums text-slate-300">Предметов — {list.length}</span>
              </header>
              <motion.ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
                {list.map((c, index) => {
                  const single = index === list.length - 1 && index % 2 === 0;
                  const width = single ? 'sm:col-span-2 lg:col-span-12' : WIDTHS[index % 4];
                  return (
                    <motion.li key={c.id} variants={itemAnim} className={width}>
                      <CaseCard {...cardProps(c)} />
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.section>
          );
        })}
      </div>
    ) : items.length ? (
      <motion.ul variants={container} initial="hidden" animate="show" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {items.map((item, index) => {
          const single = index === items.length - 1 && index % 2 === 0;
          const width = single ? 'sm:col-span-2 lg:col-span-12' : WIDTHS[index % 4];
          return (
            <motion.li key={item.id} variants={itemAnim} className={width}>
              <CaseCard {...cardProps(item)} />
            </motion.li>
          );
        })}
      </motion.ul>
    ) : (
      <p className="glass caption p-6">Кейсы не найдены.</p>
    )}
  </motion.div>;
}