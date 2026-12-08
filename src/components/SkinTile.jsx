import { RARITIES } from '../data';
import { fmt } from '../utils/format';

const PLACEHOLDER = '/assets/skin-placeholder.png';

function showPlaceholder(event) {
  const img = event.currentTarget;
  if (img.getAttribute('src') === PLACEHOLDER) {
    img.style.visibility = 'hidden';
    return;
  }
  img.src = PLACEHOLDER;
}

export default function SkinTile({ skin, compact = false }) {
  const rarity = RARITIES[skin.rarity];

  return (
    <div
      className={`skin-tile group relative isolate
        ${compact ? 'skin-tile--compact' : 'transition-transform duration-200 motion-safe:hover:z-10 motion-safe:hover:scale-105'}`}
      style={{ '--rarity': rarity.color }}
    >
      <div className={`grid place-items-center ${compact ? 'h-12' : 'h-24 sm:h-28'}`}>
        <img
          key={skin.image}
          src={skin.image}
          alt=""
          loading={compact ? 'eager' : 'lazy'}
          decoding="async"
          onError={showPlaceholder}
          className="block h-full min-h-0 w-full object-contain object-center transition-[filter] duration-200 group-hover:drop-shadow-[0_0_14px_var(--rarity)]"
        />
      </div>
      <p className="mt-1 truncate text-xs text-slate-400" title={skin.gun}>{skin.gun}</p>
      <p className="truncate text-sm font-bold" title={skin.name}>{skin.name}</p>
      {!compact && <p className="mt-1 text-[11px]" style={{ color: rarity.color }}>{rarity.label}</p>}
      <p className="mt-1 text-xs font-semibold tabular-nums text-slate-100">{fmt(skin.value)} BC</p>
    </div>
  );
}
