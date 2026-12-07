import { Diamond, Gem, UserRound } from 'lucide-react';
import { fmt } from '../utils/format';

export default function Header({ page, onNavigate, bc, tokens, name }) {
  const menu = [['cases','Кейсы'],['duels','Дуэли'],['upgrades','Апгрейды'],['quizzes','Опросы']];
  return <header className="relative z-20 border-b border-sky-200/10 bg-[#07111e]/90 backdrop-blur-2xl">
    <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap items-center gap-3">
      <button onClick={() => onNavigate('home')} className="group relative text-2xl italic tracking-tighter font-black text-cyan-100 hover:text-white mr-2" aria-label="Главная B-SITE">
        <span className="absolute -top-2 left-2 text-sm not-italic">❄</span><span className="text-sky-300">B</span>-SITE
      </button>
      <nav className="flex flex-wrap gap-1" aria-label="Главная навигация">{menu.map(([key,label]) => <button key={key} onClick={() => onNavigate(key)} className={`px-3 py-2 rounded-xl text-sm font-bold ${page === key ? 'bg-sky-300/15 text-cyan-200 shadow-ice' : 'text-slate-300 hover:bg-slate-700/40'}`}>{label}</button>)}</nav>
      <div className="ml-auto flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2 rounded-xl bg-sky-400/10 border border-sky-400/20 px-3 py-2 text-sm font-extrabold"><Diamond size={17} className="text-blue-400" fill="#3b82f6"/><span>{fmt(bc)} BC</span></div>
        <div className="flex items-center gap-2 rounded-xl bg-emerald-400/10 border border-emerald-400/25 px-3 py-2 text-sm font-extrabold text-token shadow-token"><Gem size={18}/><span>{fmt(tokens)} Tokens</span></div>
        <button onClick={() => onNavigate('profile')} className={`ghost flex items-center gap-2 text-sm ${page === 'profile' ? 'text-cyan-200' : ''}`}><UserRound size={17}/><span className="max-w-24 truncate">{name}</span></button>
      </div>
    </div>
    <div className="h-3 flex justify-around overflow-hidden border-t border-cyan-100/5">{Array.from({ length: 34 }, (_,i) => <span key={i} style={{ backgroundColor: ['#9de9ff','#55ffac','#ffd687','#ff7a91'][i%4], boxShadow: `0 0 11px ${['#9de9ff','#55ffac','#ffd687','#ff7a91'][i%4]}` }} className="h-2 w-1.5 rounded-b-full opacity-75" />)}</div>
  </header>;
}
