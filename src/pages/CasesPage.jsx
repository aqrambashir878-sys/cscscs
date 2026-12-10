import { useState } from 'react';
import { motion } from 'framer-motion';
import { CASES, CATEGORIES } from '../data';
import CaseCard from '../components/CaseCard';
import { rise } from '../utils/format';

export default function CasesPage({ cardProps }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const filters = [['all', 'Все'], ...Object.entries(CATEGORIES), ['favorites', 'Избранное']];
  const items = CASES.filter(item => {
    const inCategory = category === 'all' || item.category === category
      || (category === 'favorites' && cardProps(item).isFavorite);
    return inCategory && item.name.toLowerCase().includes(query.trim().toLowerCase());
  });

  return <motion.div {...rise}>
    <section className="glass p-7 mb-6">
      <h1 className="text-3xl font-black">Каталог кейсов</h1>
      <p className="caption mt-2">Бесплатные предпросмотры. Остатки учитываются в текущем сеансе.</p>
    </section>
    <div className="flex gap-2 overflow-x-auto pb-2 mb-4" aria-label="Категории кейсов">
      {filters.map(([id, label]) => <button key={id} type="button" onClick={() => setCategory(id)}
        aria-pressed={category === id} className={`ghost shrink-0 ${category === id ? 'filter-active' : ''}`}>{label}</button>)}
    </div>
    <input type="search" aria-label="Поиск кейса" value={query} onChange={event => setQuery(event.target.value)}
      placeholder="Поиск кейса" className="ghost w-full mb-6" />
    {items.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map(item => <CaseCard key={item.id} {...cardProps(item)} />)}
    </div> : <p className="glass caption p-6">Кейсы не найдены.</p>}
  </motion.div>;
}
