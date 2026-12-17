import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Diamond, Gem, LogIn, LogOut, Menu, Plus, UserRound, X } from 'lucide-react';
import { fmt } from '../utils/format';
import { getOnline } from '../utils/api';
import SideDropsFeed from './SideDropsFeed';

const menu = [['cases', 'Кейсы'], ['duels', 'Дуэли'], ['upgrades', 'Апгрейды'], ['quizzes', 'Опросы']];
const lights = ['#9de9ff', '#55ffac', '#ffd687', '#ff7a91'];
const depositClass = 'items-center gap-1.5 rounded-xl border border-emerald-300/30 bg-emerald-400/15 px-3 py-2 text-sm font-bold text-emerald-100 hover:bg-emerald-400/25';

export default function Header({ page, profile, onNavigate, onLogin, onLogout, onDeposit }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [online, setOnline] = useState(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;

    async function refreshOnline() {
      if (pending) return;
      pending = true;
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]);
        const count = await getOnline(signal);
        if (!controller.signal.aborted) setOnline(count);
      } catch {
        // Keep the last known count if a polling request fails.
      } finally {
        pending = false;
      }
    }

    void refreshOnline();
    const timer = setInterval(refreshOnline, 30000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function navigate(nextPage) {
    setMenuOpen(false);
    onNavigate?.(nextPage);
  }

  return (
    <>
    <header className="relative z-20 border-b border-sky-200/10 bg-[#07111e]/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-4 md:gap-3">
        <button type="button" onClick={() => navigate('home')}
          className="relative text-xl font-black italic tracking-tighter text-cyan-100 md:mr-2 md:text-2xl"
          aria-label="Главная B-SITE">
          <span className="absolute -top-2 left-2 text-sm not-italic">❄</span>
          <span className="text-sky-300">B</span>-SITE
        </button>
        {profile && <nav className="hidden flex-wrap gap-1 md:flex" aria-label="Главная навигация">
          {menu.map(([key, label]) => (
            <button type="button" key={key} onClick={() => navigate(key)}
              aria-current={page === key ? 'page' : undefined}
              className={`rounded-xl px-3 py-2 text-sm font-bold ${page === key
                ? 'bg-sky-300/15 text-cyan-200 shadow-ice' : 'text-slate-300 hover:bg-slate-700/40'}`}>
              {label}
            </button>
          ))}
        </nav>}
        <div className="ml-auto flex flex-wrap items-center gap-1.5 md:gap-2">
          <span role="status" aria-label={`Онлайн: ${online ?? '—'}`} title={`Сейчас онлайн: ${online ?? '—'}`}
            className="ghost flex items-center gap-2 whitespace-nowrap px-2 py-2 text-xs md:px-3 md:text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" aria-hidden="true" />
            <span className="hidden text-slate-300 md:inline">Онлайн</span>
            <span className="font-bold tabular-nums text-emerald-100">{online ?? '—'}</span>
          </span>
          {profile ? <>
            <span className="ghost flex items-center gap-1 whitespace-nowrap px-2 text-xs md:gap-2 md:px-4 md:text-sm" title="Игровые рубли">
              <Diamond size={17} className="text-sky-300" aria-hidden="true" /> {profile.bc == null ? '—' : fmt(profile.bc)} ₽
            </span>
            <button type="button" onClick={onDeposit} className={`hidden md:flex ${depositClass}`}>
              <Plus size={16} aria-hidden="true" /> Пополнить
            </button>
            <span className="ghost hidden items-center gap-2 text-sm md:flex"><Gem size={17} className="text-token" /> {profile.tokens == null ? '—' : fmt(profile.tokens)} Tokens</span>
            <button type="button" className="ghost flex items-center gap-2 px-2 text-sm md:px-4" onClick={() => navigate('profile')}
              aria-label="Профиль" aria-current={page === 'profile' ? 'page' : undefined}>
              <UserRound size={17} aria-hidden="true" /><span className="hidden md:inline">Профиль</span>
            </button>
            <button type="button" className="ghost hidden items-center gap-2 text-sm md:flex" onClick={onLogout}><LogOut size={17} /> Выйти</button>
            <button ref={menuButton} type="button" className="ghost p-2 md:hidden" aria-expanded={menuOpen}
              aria-controls="header-mobile-menu" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setMenuOpen(open => !open)}>
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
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
      <AnimatePresence>
        {profile && menuOpen && (
          <motion.nav id="header-mobile-menu" aria-label="Мобильная навигация"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18 }}
            className="glass absolute inset-x-3 top-full mt-2 grid gap-2 bg-[#132539]/95 p-3 shadow-ice md:hidden">
            {[['home', 'Главная'], ...menu, ['profile', 'Профиль'], ['support', 'Техподдержка']].map(([key, label]) => (
              <button type="button" key={key} className="ghost text-left text-sm"
                aria-current={page === key ? 'page' : undefined} onClick={() => navigate(key)}>{label}</button>
            ))}
            <div className="flex flex-wrap items-center gap-2 border-t border-cyan-100/10 pt-2">
              <button type="button" className={`flex ${depositClass}`} onClick={() => { setMenuOpen(false); onDeposit(); }}>
                <Plus size={16} aria-hidden="true" /> Пополнить
              </button>
              <button type="button" className="ghost text-sm" onClick={onLogout}>Выйти</button>
              <span className="caption ml-auto">{profile.tokens == null ? '—' : fmt(profile.tokens)} Tokens</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    <SideDropsFeed currentUserId={profile?.id} onNavigate={navigate} />
    </>
  );
}
