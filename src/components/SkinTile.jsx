import { RARITIES } from '../data';
import { fmt } from '../utils/format';

export default function SkinTile({ skin, compact = false }) {
  const rarity = RARITIES[skin.rarity];
  return <div className={`skin-tile ${compact ? 'skin-tile--compact' : ''}`}
    style={{ '--rarity': rarity.color }}>
    <img className="skin-image" src={skin.image} alt=""
      onError={event => {
        const image = event.currentTarget;
        if (!image.src.endsWith('/assets/skin-placeholder.png')) image.src = '/assets/skin-placeholder.png';
      }} />
    <div className="text-xs text-slate-400">{skin.gun}</div>
    <div className="font-bold text-sm truncate" title={skin.name}>{skin.name}</div>
    <div className="text-xs mt-1" style={{ color: rarity.color }}>{compact ? fmt(skin.value) + ' BC' : rarity.label}</div>
  </div>;
}
