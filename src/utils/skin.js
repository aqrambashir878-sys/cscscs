import { RARITIES, SKINS } from '../data.js';

const skinsById = new Map(SKINS.map(skin => [skin.id, skin]));
const skinsByName = new Map(SKINS.map(skin => [`${skin.gun} | ${skin.name}`, skin]));

export function normalizeSkin(skin) {
  if (typeof skin === 'string') return skinsById.get(skin) ?? null;
  if (!skin || typeof skin !== 'object') return null;

  const weapon = skin.gun;
  const title = typeof skin.name === 'string' ? skin.name.trim() : '';
  const [weaponFromTitle, ...nameParts] = title.split(' | ');
  const name = nameParts.join(' | ') || title;
  const gun = typeof weapon === 'string' ? weapon : nameParts.length ? weaponFromTitle : '';
  const local = skinsById.get(skin.id) ?? skinsByName.get(`${gun} | ${name}`);
  const rarity = typeof skin.rarity === 'string' ? skin.rarity.toLowerCase() : '';
  const amount = skin.value ?? local?.value;

  if (!name && !local) return null;
  return {
    id: skin.id ?? local?.id ?? `${gun} | ${name}`,
    gun: gun || local?.gun || '',
    name: name || local.name,
    value: amount != null && Number.isFinite(Number(amount)) ? Number(amount) : null,
    rarity: Object.hasOwn(RARITIES, rarity) ? rarity : local?.rarity ?? 'consumer',
    image: local?.image ?? skin.image ?? '/assets/skin-placeholder.png',
  };
}
