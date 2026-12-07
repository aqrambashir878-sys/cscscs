export const CATEGORIES = {
  winter: 'Зимние',
  knife: 'Ножевые',
  exclusive: 'Эксклюзивные',
};

export const RARITIES = {
  common: { label: 'Ширпотреб', color: '#a5b1c2' },
  military: { label: 'Армейское', color: '#6f9fff' },
  classified: { label: 'Засекреченное', color: '#b88aff' },
  covert: { label: 'Тайное', color: '#fa79bb' },
  knife: { label: 'Ножи', color: '#ffcb69' },
};

// chance — шкала редкости демо-предмета. Вес выпадения равен 1 / chance.
export const SKINS = [
  ["usp-ticket","USP-S","Ticket to Hell",25,"common",1],
  ["glock-water","Glock-18","Water Elemental",45,"military",3],
  ["mac-disco","MAC-10","Disco Tech",80,"classified",6],
  ["mp9-starlight","MP9","Starlight Protector",120,"covert",16],
  ["ak-redline","AK-47","Redline",180,"classified",8],
  ["m4-decimator","M4A1-S","Decimator",220,"classified",10],
  ["awp-asiimov","AWP","Asiimov",450,"covert",30],
  ["deagle-printstream","Desert Eagle","Printstream",600,"covert",45],
  ["bayonet-doppler","Bayonet","Doppler",1500,"knife",100],
].map(([id, gun, name, value, rarity, chance]) => ({
  id, gun, name, value, rarity, chance, image: `/assets/${id}.png`,
}));

export const CASES = [
  ["snow","Snowstorm",250,"#8de8ff","❄","winter",120,[0,1,2,4,6,8]],
  ["xmas","Christmas",350,"#55ffac","🎄","winter",90,[0,1,3,5,7]],
  ["year","2027 Edition",500,"#f7d17c","🎁","exclusive",75,[0,2,4,5,7,8]],
  ["neon","Neon",100,"#b67aff","◆","exclusive",160,[0,1,2,3,5]],
  ["inferno","Inferno",150,"#ff904e","🔥","knife",120,[0,1,2,4,7,8]],
  ["frost","Frost",300,"#75caff","🧊","winter",140,[0,2,4,5,6]],
].map(([id, name, price, color, emoji, category, maxSupply, indices]) => ({
  id, name, price, color, emoji, category, maxSupply, skins: indices.map(index => SKINS[index]),
}));

const ORIGINAL_QUESTIONS = [
  { question: 'На какой карте находится локация Outside?', options: ['Mirage', 'Nuke', 'Inferno', 'Anubis'], correct: 1 },
  { question: 'На какой карте находится Banana?', options: ['Overpass', 'Dust II', 'Inferno', 'Ancient'], correct: 2 },
  { question: 'Как называется игровой движок Counter-Strike 2?', options: ['Unreal Engine', 'Source 2', 'Unity', 'Frostbite'], correct: 1 },
  { question: 'В каком году вышла Counter-Strike 2?', options: ['2021', '2022', '2024', '2023'], correct: 3 },
  { question: 'Сколько игроков в одной команде стандартного матча CS2?', options: ['4', '6', '5', '7'], correct: 2 },
];

const EXTRA_QUESTIONS = [
  ["На какой карте есть Dust II callout «Long A»?",["Dust II","Nuke","Ancient","Office"],0],
  ["На какой карте точку A называют A Ramp со стороны T?",["Office","Mirage","Italy","Nuke"],1],
  ["На какой карте есть локация «Monster»?",["Vertigo","Inferno","Overpass","Anubis"],2],
  ["На какой карте есть локация «Donut»?",["Mirage","Dust II","Inferno","Ancient"],3],
  ["На какой карте есть локация «Palace» у точки A?",["Mirage","Nuke","Ancient","Vertigo"],0],
  ["Какой режим связан со спасением заложников?",["Deathmatch","Hostage Rescue","Wingman","Arms Race"],1],
  ["На какой из этих карт спасают заложников?",["Nuke","Mirage","Office","Inferno"],2],
  ["Какая карта известна двумя расположенными друг над другом плентами?",["Inferno","Dust II","Mirage","Nuke"],3],
  ["Что устанавливает команда T в режиме Bomb Defusal?",["C4","Decoy","Smoke","Kit"],0],
  ["Какой предмет ускоряет обезвреживание бомбы?",["Бронежилет","Defuse Kit","Шлем","Тазер"],1],
  ["Какая граната создаёт дымовую завесу?",["Flashbang","HE","Smoke","Decoy"],2],
  ["Какая граната ослепляет игроков?",["Smoke","HE","Molotov","Flashbang"],3],
  ["Какая граната имитирует звуки выстрелов?",["Decoy","Flashbang","HE","Incendiary"],0],
  ["Как называется зажигательная граната стороны T?",["HE","Molotov","Flashbang","Smoke"],1],
  ["Какое из этих орудий — снайперская винтовка?",["MAC-10","MP9","AWP","Nova"],2],
  ["Какое из этих орудий — дробовик?",["P250","MP7","FAMAS","Nova"],3],
  ["Какой пистолет стандартно доступен стороне T в начале матча?",["Glock-18","USP-S","P2000","Five-SeveN"],0],
  ["Какая буква в USP-S указывает на модель с глушителем?",["P","S","U","V"],1],
  ["Какое из этих орудий — пистолет-пулемёт?",["AWP","SCAR-20","MP9","Desert Eagle"],2],
  ["Сколько игроков в команде в режиме Wingman?",["3","4","5","2"],3],
  ["В каком городе прошёл первый Major по CS2?",["Копенгаген","Париж","Берлин","Стокгольм"],0],
  ["Кто выиграл первый Major по CS2?",["FaZe","NAVI","G2","Vitality"],1],
  ["Кто играл против NAVI в финале Major в Копенгагене в 2024 году?",["Spirit","MOUZ","FaZe","Cloud9"],2],
  ["В каком году прошёл первый Major по CS2?",["2022","2023","2025","2024"],3],
  ["Какая компания разработала Counter-Strike 2?",["Valve","Riot Games","Ubisoft","Epic Games"],0],
].map(([question, options, correct]) => ({ question, options, correct }));

export const QUESTIONS = [...ORIGINAL_QUESTIONS, ...EXTRA_QUESTIONS];

export const INITIAL_ROOMS = [
  { id: 101, host: 'SnowFox', icon: '🦊', budget: 1200, caseId: 'snow', count: 3 },
  { id: 102, host: 'FrostByte', icon: '🧊', budget: 2000, caseId: 'neon', count: 5 },
  { id: 103, host: 'WinterWolf', icon: '🐺', budget: 500, caseId: 'inferno', count: 3 },
];
