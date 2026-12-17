import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, Radio } from 'lucide-react';
import { RARITIES } from '../data';
import { getDropsFeed } from '../utils/api';
import { normalizeSkin } from '../utils/skin';

const REFRESH_MS = 18000;

export default function LiveDrops() {
  const [paused, setPaused] = useState(false);
  const [drops, setDrops] = useState(null);
  const [failed, setFailed] = useState(false);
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
  }, []);

  let message = '';
  if (drops === null) message = failed ? 'Не удалось загрузить ленту. Попробуем ещё раз.' : 'Загружаем дропы…';
  else if (!drops.length) message = 'Пока нет дропов. Стань первым!';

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
