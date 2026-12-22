import { useMemo, useState } from 'react';
import { ArrowRight, Boxes, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import CaseCard from '../components/CaseCard';
import LiveDrops from '../components/LiveDrops';
import { PromoBanner, RandomCasePanel, SeasonEvents, TrustStrip, useHomeClock } from '../components/home/HomeSections';
import { CASES } from '../data';

const featuredIds = ['snow', 'frost', 'xmas', 'neon', 'year', 'inferno', 'elite', 'cyber'];
const filters = [['all', 'Все кейсы'], ['winter', 'Зимние'], ['exclusive', 'Эксклюзивные'], ['knife', 'Ножевые'], ['favorites', 'Избранное']];

export default function HomePage({ onNavigate, cardProps, onCase, onViewUser }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const now = useHomeClock();
  const normalized = query.trim().toLocaleLowerCase('ru-RU');
  const items = useMemo(() => CASES.filter(item => {
    const matchCategory = category === 'all' || item.category === category || category === 'favorites' && cardProps(item).isFavorite;
    return matchCategory && item.name.toLocaleLowerCase('ru-RU').includes(normalized);
  }), [normalized, category, cardProps]);
  const shown = category === 'all' && !normalized ? featuredIds.map(id => CASES.find(item => item.id === id)).filter(Boolean) : items;
  function clear() { setQuery(''); setCategory('all'); }

  return <div className="home-page">
    <div className="home-intro"><PromoBanner onNavigate={onNavigate} now={now} /><RandomCasePanel onCase={onCase} /></div>
    <SeasonEvents now={now} />
    <section className="home-catalog" aria-labelledby="featured-title">
      <div className="section-heading"><h2 id="featured-title"><Boxes size={22} aria-hidden="true" />Подборка кейсов</h2><button type="button" className="text-action" onClick={() => onNavigate('cases')}>Все {CASES.length} кейсов<ArrowRight size={16} aria-hidden="true" /></button></div>
      <div className="catalog-toolbar glass">
        <div className="catalog-filters" role="group" aria-label="Подборки кейсов">{filters.map(([id, label]) => <button key={id} type="button" aria-pressed={id === category} className={`catalog-filter ${category === id ? 'is-active' : ''}`} onClick={() => setCategory(id)}>{id === 'favorites' && <Heart size={14} aria-hidden="true" />}{label}</button>)}</div>
        <label className="home-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Поиск кейса</span><input type="search" name="home-case-search" placeholder="Название кейса" value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Очистить поиск" onClick={() => setQuery('')}><X size={16} aria-hidden="true" /></button>}</label>
      </div>
      {shown.length ? <div className="home-case-grid">{shown.map(item => <CaseCard key={item.id} {...cardProps(item)} compact />)}</div>
        : <div className="catalog-empty glass" role="status"><SlidersHorizontal size={28} aria-hidden="true" /><h3>Кейсов не найдено</h3><p>{category === 'favorites' && !normalized ? 'Добавляй понравившиеся кейсы в избранное нажатием на сердце.' : 'Попробуй другое название или сбрось фильтры.'}</p><button type="button" className="ghost" onClick={clear}>Сбросить фильтры</button></div>}
      <p className="catalog-result" role="status">{normalized || category !== 'all' ? `Найдено кейсов: ${shown.length}` : 'Зимняя подборка и кейсы с характером'}</p>
    </section>
    <LiveDrops variant="panel" onViewUser={onViewUser} />
    <TrustStrip onNavigate={onNavigate} />
  </div>;
}
