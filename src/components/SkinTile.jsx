import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { RARITIES } from '../data';
import { fmt } from '../utils/format';

const PLACEHOLDER = '/assets/skin-placeholder.png';

function SkinArtwork({ src, name, compact }) {
  const [failed, setFailed] = useState(false);

  if (!src || src === PLACEHOLDER || failed) {
    return (
      <div role="img" aria-label={`Изображение недоступно: ${name}`}
        className="grid aspect-square h-4/5 place-items-center rounded-lg border border-white/10 bg-slate-950/40 text-slate-400">
        <ImageOff size={compact ? 20 : 26} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading={compact ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className="block h-full min-h-0 w-full min-w-0 object-contain object-center drop-shadow-md transition-transform duration-300 motion-safe:group-hover:scale-110"
    />
  );
}

export default function SkinTile({ skin, compact = false, reel = false }) {
  const rarity = RARITIES[skin.rarity] ?? RARITIES.consumer;

  return (
    <div
      className={`group relative isolate flex min-w-0 flex-col justify-between overflow-hidden rounded-xl transition-transform duration-200
        ${reel ? 'h-[68px] w-[96px] shrink-0 p-1' : compact ? 'h-[130px] w-[130px] shrink-0 p-2' : 'w-full p-3 motion-safe:hover:-translate-y-1'}`}
      style={{
        background: `radial-gradient(ellipse at 50% 30%, ${rarity.color}25, transparent 70%), #151c2c`,
        border: `1px solid ${rarity.color}40`,
        borderBottom: `3px solid ${rarity.color}`,
        boxShadow: reel ? 'none' : `0 4px 15px -5px ${rarity.color}40`,
      }}
    >
      <div className={`grid grid-cols-1 grid-rows-1 place-items-center ${reel ? 'h-10' : compact ? 'h-12' : 'h-28'}`}>
        <SkinArtwork key={skin.image} src={skin.image} name={skin.name} compact={compact} />
      </div>
      <div className="mt-1 text-center">
        {!reel && <p className="truncate text-[10px] text-slate-400" title={skin.gun}>{skin.gun}</p>}
        <p className={`truncate ${reel ? 'text-[10px]' : 'text-xs'} font-bold text-slate-100`} title={skin.name}>{skin.name}</p>
        {!compact && <p className="mt-1 text-[11px]" style={{ color: rarity.color }}>{rarity.label}</p>}
        {!reel && <p className="mt-1 text-sm font-black tabular-nums text-white">
          {skin.value == null ? '—' : `${fmt(skin.value)} ₽`}
        </p>}
      </div>
    </div>
  );
}
