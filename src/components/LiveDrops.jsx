import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ImageOff, Pause, Play, Radio, RefreshCw } from 'lucide-react';
import { RARITIES } from '../data';
import { getDropsFeed } from '../utils/api';
import { normalizeSkin } from '../utils/skin';

const REFRESH_MS = 18000;

function ActivityImage({ skin }) {
  const [failed, setFailed] = useState(false);
  return failed || !skin.image ? <ImageOff size={22} aria-hidden="true" />
    : <img src={skin.image} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function LiveDrops({ variant = 'strip', onViewUser }) {
  const [paused, setPaused] = useState(false);
  const [drops, setDrops] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const reducedMotion = useReducedMotion();
  const animated = (drops?.length ?? 0) >= 5 && !reducedMotion;

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;

    async function refresh() {
      if (pending) return;
      pending = true;
      try {
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]);
        const recent = await getDropsFeed(signal);
        if (!controller.signal.aborted) {
          setDrops(recent);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        pending = false;
      }
    }

    void refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [attempt]);

  let message = '';
  if (drops === null) message = failed ? 'Не удалось загрузить ленту. Попробуем ещё раз.' : 'Загружаем дропы…';
  else if (!drops.length) message = 'Пока нет дропов. Стань первым!';

  if (variant === 'panel') {
    const activity = (drops ?? []).flatMap(drop => {
      const skin = normalizeSkin(drop?.skin);
      return skin ? [{ ...drop, skin }] : [];
    }).slice(0, 8);
    return <section className="home-activity" aria-labelledby="activity-title">
      <div className="section-heading"><h2 id="activity-title"><Radio size={21} aria-hidden="true" />Живая активность</h2>
        <span className={`activity-status ${failed ? 'is-stale' : drops === null ? 'is-pending' : ''}`}><span className="status-dot" aria-hidden="true" />{failed ? 'Нет связи с лентой' : drops === null ? 'Подключение' : 'Данные с сервера'}</span>
      </div>
      {activity.length > 0 ? <ul className="activity-grid">{activity.map((drop, index) => <li key={drop.id ?? `${drop.username}-${drop.createdAt}-${index}`} className="activity-item glass">
        <div className="activity-image" style={{ '--rarity-color': RARITIES[drop.skin.rarity]?.color ?? '#94a3b8' }}><ActivityImage key={drop.skin.image} skin={drop.skin} /></div>
        <div className="activity-copy"><strong title={`${drop.skin.gun} | ${drop.skin.name}`}>{drop.skin.gun}<span>{drop.skin.name}</span></strong>
          {drop.userId != null && onViewUser ? <button type="button" onClick={() => onViewUser(drop.userId)} title={`Открыть профиль ${drop.username ?? 'игрока'}`}>{drop.username ?? 'Игрок'}<ArrowUpRight size={12} aria-hidden="true" /></button> : <span className="activity-username">{drop.username ?? 'Игрок'}</span>}
        </div>
        <span className="activity-value">{drop.skin.value == null ? '—' : `${drop.skin.value.toLocaleString('ru-RU')} ₽`}</span>
      </li>)}</ul> : <div className="activity-empty glass" role="status"><Radio size={24} aria-hidden="true" /><p>{failed ? 'Лента временно недоступна. Попробуй обновить её.' : drops === null ? 'Загружаем последние выпадения…' : 'В ленте пока нет предметов.'}</p>
        {failed && <button type="button" className="ghost" onClick={() => { setDrops(null); setFailed(false); setAttempt(value => value + 1); }}><RefreshCw size={15} aria-hidden="true" />Обновить ленту</button>}
      </div>}
      {failed && activity.length > 0 && <p className="caption mt-3" role="status">Показаны последние загруженные данные. Повторим запрос автоматически.</p>}
    </section>;
  }

  return (
    <section className="drops-bar relative z-10" aria-label="Последние дропы">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4">
        <span className="flex shrink-0 items-center gap-2 text-xs font-bold text-cyan-100">
          <Radio size={16} aria-hidden="true" /> Последние дропы
        </span>
        {message ? <p className="caption min-w-0" role="status">{message}</p> : (
          <div className={`min-w-0 flex-1 ${animated ? 'overflow-hidden' : 'overflow-x-auto'}`}>
            <div className={animated ? 'drops-track' : 'flex w-max'}
              style={animated ? { animationPlayState: paused ? 'paused' : 'running' } : undefined}>
              {(animated ? [false, true] : [false]).map(copy => (
                <ul className="flex shrink-0" key={String(copy)} aria-hidden={copy || undefined}>
                  {drops.map(({ id, username, skin: rawSkin }) => {
                    const skin = normalizeSkin(rawSkin);
                    if (!skin) return null;
                    const color = RARITIES[skin.rarity]?.color ?? RARITIES.consumer.color;
                    return (
                      <li className="drop-item" key={id} style={{ borderColor: color + '55' }}>
                        <span className="text-slate-400">{username} выбил{' '}</span>
                        <span style={{ color }}>{skin.gun} | {skin.name}</span>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        )}
        {animated && (
          <button type="button" className="icon-button shrink-0" aria-label={paused ? 'Запустить ленту' : 'Остановить ленту'}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  );
}
