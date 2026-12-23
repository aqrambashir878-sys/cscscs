import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search } from 'lucide-react';
import { CASES, CATEGORIES, RARITIES } from '../data';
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
  const reduced = useReducedMotion();
  return (
    <motion.ul
      variants={container}
      initial={reduced ? false : 'hidden'}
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
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [rarity, setRarity] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const filters = [['all', 'Все'], ...Object.entries(CATEGORIES), ['favorites', 'Избранное']];

  const minValue = minPrice.trim() === '' ? null : Number(minPrice);
  const maxValue = maxPrice.trim() === '' ? null : Number(maxPrice);
  const matches = item => {
    const matchesName = item.name.toLowerCase().includes(query.trim().toLowerCase());
    const matchesPrice = (minValue == null || item.price >= minValue)
      && (maxValue == null || item.price <= maxValue);
    const matchesRarity = rarity === 'all' || item.skins.some(skin => skin.rarity === rarity);
    return matchesName && matchesPrice && matchesRarity;
  };

  const items = CASES.filter(item => {
    const inCategory = category === 'all' || item.category === category
      || (category === 'favorites' && cardProps(item).isFavorite);
    return inCategory && matches(item);
  });
  if (sortBy === 'price-asc') items.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') items.sort((a, b) => b.price - a.price);
  if (sortBy === 'name') items.sort((a, b) => a.name.localeCompare(b.name, 'ru'));

  const showSections = category === 'all' && !query.trim() && !minPrice && !maxPrice
    && rarity === 'all' && sortBy === 'featured';
  const hasFilters = category !== 'all' || Boolean(query.trim()) || Boolean(minPrice) || Boolean(maxPrice)
    || rarity !== 'all' || sortBy !== 'featured';
  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setRarity('all');
    setSortBy('featured');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'tween', duration: reduced ? 0 : 0.22 }}
    >
      <section className="mb-6 border-b border-white/10 pb-5">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Каталог кейсов</h1>
        <p className="caption mt-3">Кейсы открываются за игровые баллы (₽).</p>
      </section>

      <div className="relative mb-4">
        <div
          className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(90deg,transparent,black_1rem,black_calc(100%_-_1rem),transparent)]"
          role="group"
          aria-label="Категории кейсов"
        >
          {filters.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCategory(id)}
              aria-pressed={category === id}
              className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${category === id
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

      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <fieldset className="min-w-0">
          <legend className="mb-1.5 text-xs font-medium text-slate-400">Цена, ₽</legend>
          <div className="flex gap-2">
            <input type="number" min="0" step="1" inputMode="numeric" value={minPrice}
              onChange={event => setMinPrice(event.target.value)} aria-label="Цена от"
              placeholder="От" className="ghost min-w-0 flex-1 px-3 text-sm" />
            <input type="number" min="0" step="1" inputMode="numeric" value={maxPrice}
              onChange={event => setMaxPrice(event.target.value)} aria-label="Цена до"
              placeholder="До" className="ghost min-w-0 flex-1 px-3 text-sm" />
          </div>
        </fieldset>
        <label className="min-w-0 text-xs font-medium text-slate-400">Редкость в составе
          <select value={rarity} onChange={event => setRarity(event.target.value)} className="ghost mt-1.5 block w-full text-sm text-slate-100">
            <option value="all">Любая</option>
            {Object.entries(RARITIES).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
          </select>
        </label>
        <label className="min-w-0 text-xs font-medium text-slate-400">Сортировка
          <select value={sortBy} onChange={event => setSortBy(event.target.value)} className="ghost mt-1.5 block w-full text-sm text-slate-100">
            <option value="featured">По подборке</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="name">По названию</option>
          </select>
        </label>
        {hasFilters && <button type="button" className="ghost self-end text-sm" onClick={resetFilters}>Сбросить фильтры</button>}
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
                  <p className="mt-2 text-xs text-slate-400">Предметов — {list.length}</p>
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
            onClick={resetFilters}
          >
            Сбросить фильтры
          </button>
        </section>
      )}
    </motion.div>
  );
}
