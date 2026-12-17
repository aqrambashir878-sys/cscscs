import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Gift, ImageOff, Package, Radio, Swords } from 'lucide-react';
import { CASES } from '../data';
import { fmt } from '../utils/format';
import { getDropsFeed } from '../utils/api';

const REFRESH_MS = 15000;
const MAX_DROPS = 15;

function readDrop(drop) {
  const user = drop?.user ?? drop?.player ?? {};
  const skin = drop?.skin ?? drop?.item ?? {};
  const source = String(drop?.source ?? drop?.sourceType ?? drop?.type ?? '').toLowerCase().replace(/[-_\s]/g, '');
  const caseId = drop?.caseId ?? drop?.case?.id;
  const caseName = drop?.case?.name ?? CASES.find(item => item.id === caseId)?.name ?? caseId;
  const rawPrice = drop?.price ?? drop?.value ?? skin.value ?? skin.price;
  const price = Number(rawPrice);

  return {
    id: drop?.id,
    userId: user.id ?? drop?.userId ?? drop?.playerId ?? null,
    username: String(user.username ?? user.name ?? drop?.username ?? drop?.playerName ?? 'Игрок'),
    image: skin.image ?? skin.imageUrl ?? drop?.image ?? '',
    gun: skin.gun ?? skin.weapon?.name ?? skin.weapon ?? '',
    name: skin.name ?? '',
    price: Number.isFinite(price) ? `${fmt(price)} ₽` : '— ₽',
    source,
    origin: source === 'duel' ? 'Дуэль 1×1'
      : source === 'bonus' || source === 'dailybonus' ? 'Ежедневный бонус'
        : `Выбито из кейса: ${caseName || 'Кейс'}`,
    createdAt: drop?.createdAt ?? drop?.timestamp ?? null,
  };
}

function sortNewest(drops) {
  return [...drops].sort((a, b) => {
    const timeA = Date.parse(a?.createdAt ?? a?.timestamp ?? '') || 0;
    const timeB = Date.parse(b?.createdAt ?? b?.timestamp ?? '') || 0;
    if (timeA !== timeB) return timeB - timeA;
    return Number(b?.id ?? 0) - Number(a?.id ?? 0);
  }).slice(0, MAX_DROPS);
}

function FeedSkinImage({ src, alt, large = false }) {
  const [failed, setFailed] = useState(false);
  const size = large ? 'h-48 w-full' : 'h-12 w-12';

  return src && !failed
    ? <img src={src} alt={alt} loading="lazy" className={`${size} object-contain`} onError={() => setFailed(true)} />
    : <div className={`${size} grid place-items-center text-slate-500`}><ImageOff size={large ? 30 : 17} aria-hidden="true" /></div>;
}

function ProfileButton({ drop, onViewUser, className = '' }) {
  return (
    <button type="button" title={`Открыть профиль ${drop.username}`}
      className={`truncate text-left font-semibold text-cyan-100 hover:underline ${className}`}
      onClick={() => drop.userId != null && onViewUser ? onViewUser(drop.userId) : window.alert('Профиль игрока недоступен.')}>
      {drop.username}
    </button>
  );
}

export default function SideDropsFeed({ onViewUser }) {
  const [drops, setDrops] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [tooltipTop, setTooltipTop] = useState(0);
  const reducedMotion = useReducedMotion();
  const panelRef = useRef(null);
  const tooltipRef = useRef(null);
  const hideTimer = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;

    async function refresh() {
      if (pending) return;
      pending = true;
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]);
        const feed = await getDropsFeed(signal);
        if (!controller.signal.aborted) {
          setDrops(sortNewest(feed));
          setFailed(false);
        }
      } catch {
        // Keep the last successful feed visible when the API is briefly unavailable.
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        pending = false;
        if (!controller.signal.aborted) setLoaded(true);
      }
    }

    void refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    return () => {
      clearInterval(timer);
      controller.abort();
      clearTimeout(hideTimer.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (!hovered || !tooltipRef.current || !panelRef.current) return;
    const panel = panelRef.current.getBoundingClientRect();
    const tooltip = tooltipRef.current.getBoundingClientRect();
    const top = Math.max(12, Math.min(
      hovered.anchorY - tooltip.height / 2,
      window.innerHeight - tooltip.height - 12,
    ));
    setTooltipTop(top - panel.top);
  }, [hovered]);

  function showTooltip(drop, event) {
    clearTimeout(hideTimer.current);
    const row = event.currentTarget.getBoundingClientRect();
    setHovered({ drop, anchorY: row.top + row.height / 2 });
  }

  function scheduleHide() {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setHovered(null), 140);
  }

  function clearHide() {
    clearTimeout(hideTimer.current);
  }

  function openProfile(userId) {
    if (userId == null || !onViewUser) {
      window.alert('Профиль игрока недоступен.');
      return;
    }
    setHovered(null);
    onViewUser(userId);
  }

  return (
    <aside ref={panelRef}
      className="fixed bottom-0 left-0 top-36 z-30 hidden w-64 flex-col border-y-0 border-l-0 border-r border-cyan-100/10 bg-slate-950/75 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl xl:flex"
      aria-label="Лента выпадений">
      <h2 className="flex shrink-0 items-center gap-2 border-b border-cyan-100/10 px-4 py-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
        <Radio size={15} aria-hidden="true" /> Дропы онлайн
      </h2>
      <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Последние выпадения" onScroll={() => setHovered(null)}>
        {!drops.length && <li className="px-3 py-4 text-center text-xs text-slate-400" role="status">
          {failed ? 'Не удалось загрузить ленту' : loaded ? 'Пока нет дропов' : 'Загружаем ленту…'}
        </li>}
        <AnimatePresence initial={false} mode="popLayout">
          {drops.map((rawDrop, index) => {
            const drop = readDrop(rawDrop);
            const key = drop.id ?? `${drop.username}-${drop.createdAt ?? index}`;
            return (
              <motion.li key={key} layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                transition={{ duration: 0.22 }}
                onMouseEnter={event => showTooltip(drop, event)}
                onMouseLeave={scheduleHide}
                onFocus={event => showTooltip(drop, event)}
                onBlur={scheduleHide}
                className="flex items-center gap-2 rounded-xl border border-transparent p-2 transition-colors hover:border-cyan-100/10 hover:bg-white/[0.04]">
                <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/10 bg-slate-950/60">
                  <FeedSkinImage key={drop.image} src={drop.image} alt="" />
                </div>
                <div className="min-w-0 flex-1">
                  <ProfileButton drop={drop} onViewUser={openProfile} className="text-sm" />
                  <p className="truncate text-xs font-bold tabular-nums text-emerald-200">{drop.price}</p>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      <AnimatePresence>
        {hovered && (
          <motion.div ref={tooltipRef} role="tooltip"
            initial={reducedMotion ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -4 }}
            transition={{ duration: 0.16 }}
            onMouseEnter={clearHide}
            onMouseLeave={scheduleHide}
            onFocus={clearHide}
            onBlur={scheduleHide}
            style={{ top: tooltipTop }}
            className="absolute left-full ml-3 w-80 max-w-[calc(100vw-18rem)] rounded-2xl border border-cyan-100/15 bg-slate-900/90 p-4 shadow-2xl shadow-cyan-950/50 backdrop-blur-2xl">
            <div className="grid h-48 place-items-center overflow-hidden rounded-xl border border-white/10 bg-slate-950/50">
              <FeedSkinImage src={hovered.drop.image} alt={[hovered.drop.gun, hovered.drop.name].filter(Boolean).join(' | ')} large />
            </div>
            <p className="mt-3 truncate text-base font-bold text-white">
              {[hovered.drop.gun, hovered.drop.name].filter(Boolean).join(' | ') || 'Предмет'}
            </p>
            <p className="mt-1 text-lg font-black tabular-nums text-emerald-200">{hovered.drop.price}</p>
            <p className="mt-3 flex items-start gap-2 border-t border-cyan-100/10 pt-3 text-xs leading-relaxed text-slate-300">
              {hovered.drop.source === 'duel' ? <Swords size={15} className="mt-0.5 shrink-0 text-cyan-200" aria-hidden="true" />
                : hovered.drop.source === 'bonus' || hovered.drop.source === 'dailybonus'
                  ? <Gift size={15} className="mt-0.5 shrink-0 text-cyan-200" aria-hidden="true" />
                  : <Package size={15} className="mt-0.5 shrink-0 text-cyan-200" aria-hidden="true" />}
              <span>{hovered.drop.origin}</span>
            </p>
            <div className="mt-3 border-t border-cyan-100/10 pt-3">
              <ProfileButton drop={hovered.drop} onViewUser={openProfile} className="max-w-full text-sm" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
