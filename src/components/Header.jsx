import { Diamond, Gem, LogIn, LogOut, Plus, UserRound } from 'lucide-react';
import { fmt } from '../utils/format';

const menu = [['cases', 'Кейсы'], ['duels', 'Дуэли'], ['upgrades', 'Апгрейды'], ['quizzes', 'Опросы']];
const lights = ['#9de9ff', '#55ffac', '#ffd687', '#ff7a91'];

export default function Header({ page, profile, onNavigate, onLogin, onLogout, onDeposit }) {
  return (
    <header className="relative z-20 border-b border-sky-200/10 bg-[#07111e]/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-4">
        <button type="button" onClick={() => onNavigate?.('home')}
          className="relative mr-2 text-2xl font-black italic tracking-tighter text-cyan-100"
          aria-label="Главная B-SITE">
          <span className="absolute -top-2 left-2 text-sm not-italic">❄</span>
          <span className="text-sky-300">B</span>-SITE
        </button>
        {profile && <nav className="flex flex-wrap gap-1" aria-label="Главная навигация">
          {menu.map(([key, label]) => (
            <button type="button" key={key} onClick={() => onNavigate(key)}
              aria-current={page === key ? 'page' : undefined}
              className={`rounded-xl px-3 py-2 text-sm font-bold ${page === key
                ? 'bg-sky-300/15 text-cyan-200 shadow-ice' : 'text-slate-300 hover:bg-slate-700/40'}`}>
              {label}
            </button>
          ))}
        </nav>}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {profile ? <>
            <span className="ghost flex items-center gap-2 text-sm" title="Игровые рубли"><Diamond size={17} className="text-sky-300" /> {profile.bc == null ? '—' : fmt(profile.bc)} ₽</span>
            <button type="button" onClick={onDeposit}
              className="flex items-center gap-1.5 rounded-xl border border-emerald-300/30 bg-emerald-400/15 px-3 py-2 text-sm font-bold text-emerald-100 hover:bg-emerald-400/25">
              <Plus size={16} aria-hidden="true" /> Пополнить
            </button>
            <span className="ghost flex items-center gap-2 text-sm"><Gem size={17} className="text-token" /> {profile.tokens == null ? '—' : fmt(profile.tokens)} Tokens</span>
            <button type="button" className="ghost flex items-center gap-2 text-sm" onClick={() => onNavigate('profile')}
              aria-current={page === 'profile' ? 'page' : undefined}><UserRound size={17} /> Профиль</button>
            <button type="button" className="ghost flex items-center gap-2 text-sm" onClick={onLogout}><LogOut size={17} /> Выйти</button>
          </> : onLogin && (
            <button type="button" className="ghost flex items-center gap-2 text-sm" onClick={onLogin}><LogIn size={17} /> Войти</button>
          )}
        </div>
      </div>
      <div className="flex h-3 justify-around overflow-hidden border-t border-cyan-100/5" aria-hidden="true">
        {Array.from({ length: 34 }, (_, index) => {
          const color = lights[index % lights.length];
          return <span key={index} style={{ backgroundColor: color, boxShadow: `0 0 11px ${color}` }} className="h-2 w-1.5 rounded-b-full opacity-75" />;
        })}
      </div>
    </header>
  );
}
