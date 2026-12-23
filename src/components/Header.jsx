import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Boxes, Gem, LayoutGrid, LogIn, LogOut, Menu, Plus, Snowflake, Swords, UserRound, X, Zap } from 'lucide-react';
import { fmt } from '../utils/format';
import { getOnline } from '../utils/api';
import SideDropsFeed from './SideDropsFeed';

const navigation = [
  ['home', 'Главная', LayoutGrid], ['cases', 'Кейсы', Boxes],
  ['duels', 'Дуэли', Swords], ['upgrades', 'Апгрейды', Zap], ['quizzes', 'Опросы', Gem],
];

export default function Header({ page, profile, onNavigate, onLogin, onLogout, onDeposit, onViewUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [online, setOnline] = useState(null);
  const [onlineFailed, setOnlineFailed] = useState(false);
  const menuButton = useRef(null);
  const menuPanel = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function refresh() {
      if (pending) return;
      pending = true;
      try {
        const count = await getOnline(AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]));
        if (!controller.signal.aborted) { setOnline(count); setOnlineFailed(false); }
      } catch {
        if (!controller.signal.aborted) setOnlineFailed(true);
      } finally { pending = false; }
    }
    void refresh();
    const timer = setInterval(refresh, 30000);
    return () => { clearInterval(timer); controller.abort(); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss(event) {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); }
      if (event.type === 'pointerdown' && !menuPanel.current?.contains(event.target) && !menuButton.current?.contains(event.target)) setMenuOpen(false);
    }
    function closeOnDesktop() { if (window.innerWidth >= 1328) setMenuOpen(false); }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [menuOpen]);

  function navigate(nextPage) {
    setMenuOpen(false);
    onNavigate?.(nextPage);
  }
  const onlineIndicator = <span className={`online-indicator ${onlineFailed ? 'is-stale' : online == null ? 'is-pending' : ''}`}
    title={onlineFailed ? 'Не удалось обновить онлайн' : 'Пользователей онлайн'}>
    <span className="status-dot" aria-hidden="true" /><span className="tabular-nums">{online == null ? '—' : fmt(online)}</span>
    <span className="online-label">{onlineFailed ? 'нет связи' : 'онлайн'}</span>
  </span>;

  return <>
    <header className="site-header">
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <div className="header-shell">
        <button type="button" className="site-logo" onClick={() => navigate('home')} aria-label="Главная B-SITE">
          <span className="logo-mark" aria-hidden="true"><Snowflake size={22} strokeWidth={2.3} /></span>
          <span>B<span className="text-ember">-</span>SITE</span>
        </button>
        {profile && <nav className="desktop-navigation" aria-label="Главная навигация">
          {navigation.map(([id, label, Icon]) => <button key={id} type="button" className={`nav-item ${page === id ? 'is-active' : ''}`}
            aria-current={page === id ? 'page' : undefined} onClick={() => navigate(id)}>
            <Icon size={16} aria-hidden="true" />{label}
          </button>)}
        </nav>}
        <div className="header-account">
          <div className="header-online">{onlineIndicator}</div>
          {profile ? <>
            <span className="header-tokens" title="Жетоны"><Gem size={15} aria-hidden="true" /><span>{profile.tokens == null ? '—' : fmt(profile.tokens)}</span><span className="sr-only">жетонов</span></span>
            <div className="balance-control">
              <span title={`Игровой баланс: ${profile.bc == null ? '—' : fmt(profile.bc)} ₽`} className="balance-value">{profile.bc == null ? '—' : fmt(profile.bc)} <span>₽</span></span>
              <button type="button" className="deposit-button" onClick={onDeposit} aria-label="Пополнить баланс"><Plus size={17} aria-hidden="true" /><span>Пополнить</span></button>
            </div>
            <button type="button" className="profile-button" onClick={() => navigate('profile')} aria-label="Открыть профиль"
              aria-current={page === 'profile' ? 'page' : undefined}><UserRound size={19} aria-hidden="true" /></button>
            <button type="button" className="header-logout icon-button" onClick={onLogout} aria-label="Выйти из аккаунта"><LogOut size={17} aria-hidden="true" /></button>
            <button type="button" ref={menuButton} className="header-menu-toggle icon-button" aria-expanded={menuOpen}
              aria-controls="header-mobile-menu" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </> : onLogin && <button type="button" className="cta header-login" onClick={onLogin}><LogIn size={17} aria-hidden="true" /><span>Войти</span><ArrowUpRight size={15} aria-hidden="true" /></button>}
        </div>
      </div>
      <AnimatePresence>
        {profile && menuOpen && <motion.nav ref={menuPanel} id="header-mobile-menu" className="mobile-navigation glass" aria-label="Мобильная навигация"
          initial={{ opacity: 0, y: reduced ? 0 : -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          transition={{ type: 'tween', duration: reduced ? 0 : .16, ease: [.23, 1, .32, 1] }}>
          <div className="mobile-account-summary">{onlineIndicator}<span className="flex items-center gap-2 text-token"><Gem size={16} aria-hidden="true" />{profile.tokens == null ? '—' : fmt(profile.tokens)} жетонов</span></div>
          {navigation.map(([id, label, Icon]) => <button key={id} type="button" className={`nav-item ${page === id ? 'is-active' : ''}`}
            aria-current={page === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={18} aria-hidden="true" />{label}<ArrowUpRight size={15} className="ml-auto" aria-hidden="true" /></button>)}
          <div className="mobile-menu-footer">
            <button type="button" className="ghost" onClick={() => navigate('profile')}><UserRound size={16} aria-hidden="true" />Профиль</button>
            <button type="button" className="ghost" onClick={() => navigate('support')}>Поддержка</button>
            <button type="button" className="ghost" onClick={onLogout}><LogOut size={16} aria-hidden="true" />Выйти</button>
          </div>
        </motion.nav>}
      </AnimatePresence>
    </header>
    {profile && page !== 'home' && page !== 'cases' && <SideDropsFeed onViewUser={onViewUser} />}
  </>;
}
