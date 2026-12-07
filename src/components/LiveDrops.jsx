import { useState } from 'react';
import { Pause, Play, Radio } from 'lucide-react';
import useLiveDrops from '../hooks/useLiveDrops';
import { RARITIES } from '../data';

export default function LiveDrops() {
  const [paused, setPaused] = useState(false);
  const drops = useLiveDrops(paused);
  return <section className="drops-bar relative z-10" aria-label="Симуляция дропов">
    <div className="flex items-center gap-3 max-w-7xl mx-auto px-4">
      <span className="shrink-0 flex items-center gap-2 text-xs font-bold text-cyan-100">
        <Radio size={16} /> Демо-дропы
      </span>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="drops-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          {[false, true].map(copy => <ul className="flex shrink-0" key={String(copy)} aria-hidden={copy || undefined}>
            {drops.map(({ id, name, skin }) => <li className="drop-item" key={id}
              style={{ borderColor: RARITIES[skin.rarity].color + '55' }}>
              <span className="text-slate-400">{name}</span>
              <span style={{ color: RARITIES[skin.rarity].color }}>{skin.gun} · {skin.name}</span>
            </li>)}
          </ul>)}
        </div>
      </div>
      <button className="icon-button shrink-0" aria-label={paused ? 'Запустить ленту' : 'Остановить ленту'}
        onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
    </div>
  </section>;
}
