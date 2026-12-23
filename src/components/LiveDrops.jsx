import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Gem, ImageOff, Pause, Play, Radio, RefreshCw, UserRound } from 'lucide-react';
import { CASES, RARITIES } from '../data';
import { getDropsFeed } from '../utils/api';
import { normalizeSkin } from '../utils/skin';
import { fmt } from '../utils/format';
import CaseIllustration from './CaseIllustration';

const REFRESH_MS = 18000;
const LIMIT = 30;
const ease = [.22, 1, .36, 1];

function readFeed(recent) {
  const seen = new Set();
  return recent.flatMap(drop => {
    const skin = normalizeSkin(drop?.skin);
    if (!skin) return [];
    const key = String(drop.id ?? JSON.stringify([drop.userId, drop.username, drop.caseId, drop.createdAt, skin.id]));
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ ...drop, skin, key }];
  }).slice(0, LIMIT);
}

function DropImage({ skin }) {
  const [failed, setFailed] = useState(false);
  return failed || !skin.image ? <ImageOff size={26} aria-hidden="true" />
    : <img src={skin.image} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

function DropCard({ drop, featured = false, expanded, onExpand, onCase, onViewUser }) {
  const [revealed, setRevealed] = useState(false);
  const selectionKey = `${featured ? 'featured:' : ''}${drop.key}`;
  const caseData = CASES.find(item => item.id === drop.caseId);
  const color = RARITIES[drop.skin.rarity]?.color ?? RARITIES.consumer.color;
  const username = drop.username || 'Игрок';
  const title = [drop.skin.gun, drop.skin.name].filter(Boolean).join(' | ');
  const price = drop.skin.value == null ? 'Цена неизвестна' : `${fmt(drop.skin.value)} ₽`;
  return <article className={`feed-card ${featured ? 'feed-card--featured' : ''}`} data-open={expanded || undefined}
    style={{ '--drop-color': color }}
    onPointerEnter={event => { if (event.pointerType !== 'touch') setRevealed(true); }}
    onPointerLeave={event => { if (!event.currentTarget.contains(document.activeElement)) setRevealed(false); }}
    onFocusCapture={() => setRevealed(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setRevealed(false); }}
    onKeyDown={event => {
      if (event.key !== 'Escape') return;
      onExpand(null);
      event.currentTarget.closest('.live-feed').querySelector('.feed-transport').focus();
    }}>
    <button type="button" className="feed-preview" aria-expanded={expanded} aria-label={`${title}, ${price}. Показать кейс и игрока ${username}`}
      title={`${title} · ${price}`} onClick={() => onExpand(expanded ? null : selectionKey)}>
      {featured && <span className="feed-feature-label"><Gem size={12} aria-hidden="true" />Топ в ленте</span>}
      <span className="feed-image"><DropImage key={drop.skin.image} skin={drop.skin} /></span>
      <span className="feed-skin-name">{drop.skin.name}</span>
      {featured && <span className="feed-feature-value">{price}</span>}
    </button>
    <div className="feed-card-actions">
      <button type="button" className="feed-case-action" disabled={!caseData || !onCase}
        aria-label={caseData ? `Перейти к кейсу ${caseData.name}` : 'Кейс недоступен'} title={caseData?.name ?? 'Кейс отсутствует в каталоге'}
        onClick={() => { onExpand(null); onCase(caseData); }}>
        {caseData ? <span className="feed-case-art">{(expanded || revealed) && <CaseIllustration caseData={caseData} />}</span> : <ImageOff size={20} aria-hidden="true" />}
        <span>{caseData?.name ?? 'Кейс недоступен'}</span>
        {caseData && <ArrowUpRight size={13} aria-hidden="true" />}
      </button>
      <button type="button" className="feed-user-action" disabled={drop.userId == null || !onViewUser}
        aria-label={`Профиль игрока ${username}`} title={username} onClick={() => { onExpand(null); onViewUser(drop.userId); }}>
        <UserRound size={13} aria-hidden="true" /><span>{username}</span><ArrowUpRight size={12} aria-hidden="true" />
      </button>
    </div>
  </article>;
}

export default function LiveDrops({ onViewUser, onCase, holdUpdates = false }) {
  const [drops, setDrops] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [sort, setSort] = useState('latest');
  const [expanded, setExpanded] = useState(null);
  const reduced = useReducedMotion();
  const queued = useRef(null);
  const held = paused || hovered || focused || hidden || expanded != null || holdUpdates;
  const heldRef = useRef(held);
  heldRef.current = held;

  useEffect(() => {
    if (!held && queued.current) setDrops(queued.current);
  }, [held]);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const recent = readFeed(await getDropsFeed(AbortSignal.any([controller.signal, AbortSignal.timeout(15000)])));
        if (!controller.signal.aborted) {
          queued.current = recent;
          setDrops(current => current === null || !heldRef.current ? recent : current);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally { pending = false; }
    }
    function visibility() {
      setHidden(document.hidden);
      if (!document.hidden) void refresh();
    }
    void refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener('visibilitychange', visibility);
    return () => { clearInterval(timer); controller.abort(); document.removeEventListener('visibilitychange', visibility); };
  }, [attempt]);

  const byValue = useMemo(() => [...(drops ?? [])].sort((a, b) => (b.skin.value ?? -1) - (a.skin.value ?? -1)), [drops]);
  const featured = byValue.find(drop => drop.skin.value != null);
  const items = sort === 'value' ? byValue : drops ?? [];
  const message = failed ? 'Лента недоступна. Попробуй обновить.' : drops === null ? 'Загружаем последние дропы…' : 'В ленте пока нет предметов.';
  const cardProps = (drop, featured = false) => ({ drop, featured, expanded: expanded === `${featured ? 'featured:' : ''}${drop.key}`, onExpand: setExpanded, onCase, onViewUser });

  return <section className="live-feed" aria-label="Последние дропы"
    onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(true); }} onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(false); setExpanded(null); }
    }}>
    <div className="feed-shell">
      <div className="feed-tools" role="group" aria-label="Порядок последних дропов">
        <button type="button" aria-label="Последние по времени" title="Последние по времени" aria-pressed={sort === 'latest'} onClick={() => { setSort('latest'); setExpanded(null); }}><Radio size={18} aria-hidden="true" /></button>
        <button type="button" aria-label="Дорогие в ленте" title="Дорогие среди загруженных дропов" aria-pressed={sort === 'value'} onClick={() => { setSort('value'); setExpanded(null); }}><Gem size={18} aria-hidden="true" /></button>
      </div>
      {featured && <div className="feed-feature"><DropCard {...cardProps(featured, true)} /></div>}
      <button type="button" className="feed-transport" aria-label={paused ? 'Продолжить обновление ленты' : 'Приостановить обновление ленты'} aria-pressed={paused}
        title={paused ? 'Продолжить обновление' : 'Приостановить обновление'} onClick={() => { setPaused(value => !value); setExpanded(null); }}>
        {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}<span>{paused ? 'Старт' : 'Пауза'}</span>
      </button>
      <div className="feed-window" tabIndex={0} role="region" aria-label="Горизонтальная лента предметов">
        {items.length ? <ul className="feed-track"><AnimatePresence initial={false} mode="popLayout">
          {items.map(drop => <motion.li key={drop.key} layout={reduced ? false : 'position'} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ type: 'tween', duration: reduced ? 0 : .3, ease }}><DropCard {...cardProps(drop)} /></motion.li>)}
        </AnimatePresence></ul> : <div className="feed-message" role="status"><Radio size={20} aria-hidden="true" /><p>{message}</p>
          {failed && <button type="button" className="icon-button" aria-label="Обновить ленту" onClick={() => setAttempt(value => value + 1)}><RefreshCw size={16} aria-hidden="true" /></button>}
        </div>}
      </div>
      {failed && items.length > 0 && <span className="feed-stale" role="status" title="Показаны последние загруженные данные">Нет связи</span>}
    </div>
  </section>;
}
