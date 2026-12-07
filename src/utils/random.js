export function getRandomSkin(skins, random = Math.random) {
  if (skins.length === 0) throw new RangeError('Пустой список скинов');
  // Чем выше показатель редкости chance, тем меньше вес выпадения.
  const weights = skins.map(skin => 1 / skin.chance);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let roll = random() * total;
  return skins.find((_, index) => (roll -= weights[index]) < 0) ?? skins.at(-1);
}

export function pickQuestions(ids, count) {
  const result = [...ids];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result.slice(0, count);
}
