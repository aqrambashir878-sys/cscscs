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

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const itemAnim = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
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

  const showSections = category === 'all';

  return <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
    <section className="glass p-7 mb-6">
      <h1 className="text-3xl font-black">Каталог кейсов</h1>
      <p className="caption mt-2">Кейсы открываются за игровые баллы (₽).</p>
    </section>

    <div className="flex gap-2 overflow-x-auto pb-2 mb-4" aria-label="Категории кейсов">
      {filters.map(([id, label]) => <button key={id} type="button" onClick={() => setCategory(id)}
        aria-pressed={category === id} className={`ghost shrink-0 ${category === id ? 'filter-active' : ''}`}>{label}</button>)}
    </div>

    <input type="search" aria-label="Поиск кейса" value={query} onChange={event => setQuery(event.target.value)}
      placeholder="Поиск кейса" className="ghost w-full mb-6" />

    {showSections ? (
      <div className="space-y-10">
        {SECTIONS.map(({ key, title }) => {
          const list = CASES.filter(c => c.category === key && matches(c));
          if (!list.length) return null;
          return (
            <motion.section key={key} variants={container} initial="hidden" animate="show">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-black tracking-tight">{title}</h2>
                <span className="caption">{list.length} шт.</span>
              </div>
              <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {list.map(c => (
                  <motion.div key={c.id} variants={itemAnim}>
                    <CaseCard {...cardProps(c)} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          );
        })}
      </div>
    ) : items.length ? (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map(item => <CaseCard key={item.id} {...cardProps(item)} />)}
      </div>
    ) : (
      <p className="glass caption p-6">Кейсы не найдены.</p>
    )}
  </motion.div>;
}