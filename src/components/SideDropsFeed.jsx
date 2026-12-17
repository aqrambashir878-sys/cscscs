import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ImageOff, Radio } from 'lucide-react';
import { fmt } from '../utils/format';
import { getDropsFeed } from '../utils/api';

const REFRESH_MS = 15000;

function FeedSkinImage({ src }) {
  const [failed, setFailed] = useState(false);

  return src && !failed
    ? <img src={src} alt="" loading="lazy" className="h-12 w-12 object-contain" onError={() => setFailed(true)} />
    : <ImageOff size={17} className="text-slate-500" aria-hidden="true" />;
}

function readDrop(drop) {
  const user = drop?.user ?? drop?.player ?? {};
  const skin = drop?.skin ?? drop?.item ?? {};
  const username = user.username ?? user.name ?? drop?.username ?? drop?.playerName ?? 'Игрок';
  const source = drop?.source ?? drop?.sourceType ?? drop?.type ?? '—';
  const sourceKey = String(source).toLowerCase().replace(/[-_\s]/g, '');
  const sourceLabel = ({ case: 'Кейс', cases: 'Кейс', caseopen: 'Кейс', casedrop: 'Кейс', duel: 'Дуэль', duels: 'Дуэль', duelopen: 'Дуэль', dueldrop: 'Дуэль' })[sourceKey] ?? String(source);
  const rawPrice = drop?.price ?? drop?.value ?? skin.value ?? skin.price;
  const price = Number(rawPrice);
  const profileUrl = user.profileUrl ?? user.profile_url ?? user.profileLink ?? user.url
    ?? (typeof user.profile === 'string' ? user.profile : user.profile?.url)
    ?? drop?.profileUrl ?? drop?.profile_url ?? drop?.profileLink ?? drop?.profile?.url;

  return {
    id: drop?.id,
    username: String(username),
    image: skin.image ?? skin.imageUrl ?? drop?.image ?? '',
    price: Number.isFinite(price) ? `${fmt(price)} ₽` : '— ₽',
    source: sourceLabel,
    userId: user.id ?? drop?.userId ?? drop?.playerId ?? null,
    profileUrl: typeof profileUrl === 'string' && profileUrl ? profileUrl : null,
  };
}

function SafeProfileLink({ href, userId, currentUserId, onNavigate, username, title }) {
  let safeHref = null;
  if (href) {
    try {
      const url = new URL(href, window.location.origin);
      if (url.protocol === 'http:' || url.protocol === 'https:') safeHref = url.href;
    } catch {}
  }

  if (safeHref) return <a href={safeHref} title={title} className="truncate text-sm font-semibold text-cyan-100 hover:underline">{username}</a>;

  const isCurrentUser = userId != null && currentUserId != null && String(userId) === String(currentUserId);
  return <button type="button" title={title} className="truncate text-left text-sm font-semibold text-cyan-100 hover:underline"
    onClick={() => isCurrentUser ? onNavigate?.('profile') : window.alert('Профиль игрока недоступен.')}>{username}</button>;
}

export default function SideDropsFeed({ currentUserId, onNavigate }) {
  const [drops, setDrops] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;

    async function refresh() {
      if (pending) return;
      pending = true;
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]);
        const feed = await getDropsFeed(signal);
        if (!controller.signal.aborted) setDrops(feed);
      } catch {
        // Keep the last successful feed visible when the API is briefly unavailable.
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
    };
  }, []);

  return (
    <aside className="fixed left-4 top-1/2 z-30 hidden max-h-[60vh] w-56 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-cyan-100/10 bg-slate-950/75 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl lg:flex"
      aria-label="Лента выпадений">
      <h2 className="flex shrink-0 items-center gap-2 border-b border-cyan-100/10 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
        <Radio size={15} aria-hidden="true" /> Дропы онлайн
      </h2>
      <ul className="max-h-[60vh] space-y-1 overflow-y-auto p-2">
        {!drops.length && <li className="px-3 py-4 text-center text-xs text-slate-400" role="status">
          {loaded ? 'Пока нет дропов' : 'Загружаем ленту…'}
        </li>}
        <AnimatePresence initial={false} mode="popLayout">
          {drops.map((rawDrop, index) => {
            const drop = readDrop(rawDrop);
            const key = drop.id ?? `${drop.username}-${rawDrop?.createdAt ?? rawDrop?.timestamp ?? index}`;
            const tooltip = `Источник: ${drop.source}\nИгрок: ${drop.username}`;
            return (
              <motion.li key={key} layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
                transition={{ duration: 0.22 }}
                title={tooltip}
                className="flex items-center gap-2 rounded-xl border border-transparent p-2 transition-colors hover:border-cyan-100/10 hover:bg-white/[0.04]">
                <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/10 bg-slate-950/60">
                  <FeedSkinImage key={drop.image} src={drop.image} />
                </div>
                <div className="min-w-0 flex-1">
                  <SafeProfileLink href={drop.profileUrl} userId={drop.userId} currentUserId={currentUserId}
                    onNavigate={onNavigate} username={drop.username} title={tooltip} />
                  <p className="truncate text-xs font-bold tabular-nums text-emerald-200">{drop.price}</p>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </aside>
  );
}
