export const CATEGORIES = {
  winter: 'Зимние',
  knife: 'Ножевые',
  exclusive: 'Эксклюзивные',
};

export const RARITIES = {
  consumer: { label: "Ширпотреб", color: "#b0c3d9" },
  industrial: { label: "Промышленное", color: "#5e98d9" },
  "mil-spec": { label: "Армейское", color: "#4b69ff" },
  restricted: { label: "Запрещенное", color: "#8847ff" },
  classified: { label: "Засекреченное", color: "#d32ce6" },
  covert: { label: "Тайное", color: "#eb4b4b" },
  contraband: { label: "Контрабанда", color: "#e4ae39" },
  knife: { label: "Ножи/Перчатки", color: "#ffd700" },
};

// Названия и исходные изображения взяты из skins.json ByMykel/CSGO-API.
// PNG поставляются вместе со сборкой через public/assets/skins.
// Порядок первых девяти записей нужен для переноса старых коллекций.
// value — условная стоимость в BC. Вес выпадения равен 1 / chance.
export const SKINS = [
  {
    id: "usp-ticket", gun: "USP-S", name: "Ticket to Hell",
    value: 25, rarity: "restricted", chance: 1,
    image: "/assets/skins/usp-ticket.png",
  },
  {
    id: "glock-water", gun: "Glock-18", name: "Water Elemental",
    value: 45, rarity: "classified", chance: 3,
    image: "/assets/skins/glock-water.png",
  },
  {
    id: "mac-disco", gun: "MAC-10", name: "Disco Tech",
    value: 80, rarity: "classified", chance: 6,
    image: "/assets/skins/mac-disco.png",
  },
  {
    id: "mp9-starlight", gun: "MP9", name: "Starlight Protector",
    value: 120, rarity: "covert", chance: 16,
    image: "/assets/skins/mp9-starlight.png",
  },
  {
    id: "ak-redline", gun: "AK-47", name: "Redline",
    value: 180, rarity: "classified", chance: 8,
    image: "/assets/skins/ak-redline.png",
  },
  {
    id: "m4-decimator", gun: "M4A1-S", name: "Decimator",
    value: 220, rarity: "classified", chance: 10,
    image: "/assets/skins/m4-decimator.png",
  },
  {
    id: "awp-asiimov", gun: "AWP", name: "Asiimov",
    value: 450, rarity: "covert", chance: 45,
    image: "/assets/skins/awp-asiimov.png",
  },
  {
    id: "deagle-printstream", gun: "Desert Eagle", name: "Printstream",
    value: 600, rarity: "covert", chance: 45,
    image: "/assets/skins/deagle-printstream.png",
  },
  {
    id: "bayonet-doppler", gun: "Bayonet", name: "Doppler",
    value: 1500, rarity: "knife", chance: 100,
    image: "/assets/skins/bayonet-doppler.png",
  },
  {
    id: "ak-asiimov", gun: "AK-47", name: "Asiimov",
    value: 420, rarity: "covert", chance: 34,
    image: "/assets/skins/ak-asiimov.png",
  },
  {
    id: "ak-vulcan", gun: "AK-47", name: "Vulcan",
    value: 590, rarity: "covert", chance: 47,
    image: "/assets/skins/ak-vulcan.png",
  },
  {
    id: "ak-neon-rider", gun: "AK-47", name: "Neon Rider",
    value: 510, rarity: "covert", chance: 38,
    image: "/assets/skins/ak-neon-rider.png",
  },
  {
    id: "ak-bloodsport", gun: "AK-47", name: "Bloodsport",
    value: 490, rarity: "covert", chance: 36,
    image: "/assets/skins/ak-bloodsport.png",
  },
  {
    id: "ak-fire-serpent", gun: "AK-47", name: "Fire Serpent",
    value: 1400, rarity: "covert", chance: 79,
    image: "/assets/skins/ak-fire-serpent.png",
  },
  {
    id: "ak-aquamarine", gun: "AK-47", name: "Aquamarine Revenge",
    value: 360, rarity: "covert", chance: 29,
    image: "/assets/skins/ak-aquamarine.png",
  },
  {
    id: "ak-inheritance", gun: "AK-47", name: "Inheritance",
    value: 650, rarity: "covert", chance: 48,
    image: "/assets/skins/ak-inheritance.png",
  },
  {
    id: "ak-case-hardened", gun: "AK-47", name: "Case Hardened",
    value: 680, rarity: "classified", chance: 52,
    image: "/assets/skins/ak-case-hardened.png",
  },
  {
    id: "ak-slate", gun: "AK-47", name: "Slate",
    value: 105, rarity: "restricted", chance: 7,
    image: "/assets/skins/ak-slate.png",
  },
  {
    id: "awp-dragon-lore", gun: "AWP", name: "Dragon Lore",
    value: 3600, rarity: "covert", chance: 98,
    image: "/assets/skins/awp-dragon-lore.png",
  },
  {
    id: "awp-medusa", gun: "AWP", name: "Medusa",
    value: 2300, rarity: "covert", chance: 87,
    image: "/assets/skins/awp-medusa.png",
  },
  {
    id: "awp-gungnir", gun: "AWP", name: "Gungnir",
    value: 3500, rarity: "covert", chance: 96,
    image: "/assets/skins/awp-gungnir.png",
  },
  {
    id: "awp-lightning", gun: "AWP", name: "Lightning Strike",
    value: 1100, rarity: "covert", chance: 65,
    image: "/assets/skins/awp-lightning.png",
  },
  {
    id: "awp-neo-noir", gun: "AWP", name: "Neo-Noir",
    value: 460, rarity: "covert", chance: 36,
    image: "/assets/skins/awp-neo-noir.png",
  },
  {
    id: "awp-hyper-beast", gun: "AWP", name: "Hyper Beast",
    value: 390, rarity: "covert", chance: 34,
    image: "/assets/skins/awp-hyper-beast.png",
  },
  {
    id: "awp-worm-god", gun: "AWP", name: "Worm God",
    value: 72, rarity: "restricted", chance: 5,
    image: "/assets/skins/awp-worm-god.png",
  },
  {
    id: "m4a4-howl", gun: "M4A4", name: "Howl",
    value: 3300, rarity: "contraband", chance: 97,
    image: "/assets/skins/m4a4-howl.png",
  },
  {
    id: "m4a4-the-emperor", gun: "M4A4", name: "The Emperor",
    value: 520, rarity: "covert", chance: 40,
    image: "/assets/skins/m4a4-the-emperor.png",
  },
  {
    id: "m4a4-desolate-space", gun: "M4A4", name: "Desolate Space",
    value: 270, rarity: "classified", chance: 16,
    image: "/assets/skins/m4a4-desolate-space.png",
  },
  {
    id: "m4a4-neo-noir", gun: "M4A4", name: "Neo-Noir",
    value: 350, rarity: "covert", chance: 30,
    image: "/assets/skins/m4a4-neo-noir.png",
  },
  {
    id: "m4a1s-printstream", gun: "M4A1-S", name: "Printstream",
    value: 710, rarity: "covert", chance: 51,
    image: "/assets/skins/m4a1s-printstream.png",
  },
  {
    id: "m4a1s-blue-phosphor", gun: "M4A1-S", name: "Blue Phosphor",
    value: 1200, rarity: "classified", chance: 63,
    image: "/assets/skins/m4a1s-blue-phosphor.png",
  },
  {
    id: "m4a1s-chanticos-fire", gun: "M4A1-S", name: "Chantico's Fire",
    value: 480, rarity: "covert", chance: 37,
    image: "/assets/skins/m4a1s-chanticos-fire.png",
  },
  {
    id: "m4a1s-hyper-beast", gun: "M4A1-S", name: "Hyper Beast",
    value: 390, rarity: "covert", chance: 31,
    image: "/assets/skins/m4a1s-hyper-beast.png",
  },
  {
    id: "usp-kill-confirmed", gun: "USP-S", name: "Kill Confirmed",
    value: 550, rarity: "covert", chance: 41,
    image: "/assets/skins/usp-kill-confirmed.png",
  },
  {
    id: "usp-printstream", gun: "USP-S", name: "Printstream",
    value: 340, rarity: "covert", chance: 28,
    image: "/assets/skins/usp-printstream.png",
  },
  {
    id: "deagle-blaze", gun: "Desert Eagle", name: "Blaze",
    value: 1050, rarity: "restricted", chance: 60,
    image: "/assets/skins/deagle-blaze.png",
  },
  {
    id: "deagle-code-red", gun: "Desert Eagle", name: "Code Red",
    value: 430, rarity: "covert", chance: 34,
    image: "/assets/skins/deagle-code-red.png",
  },
  {
    id: "glock-fade", gun: "Glock-18", name: "Fade",
    value: 1450, rarity: "restricted", chance: 72,
    image: "/assets/skins/glock-fade.png",
  },
  {
    id: "glock-vogue", gun: "Glock-18", name: "Vogue",
    value: 150, rarity: "classified", chance: 10,
    image: "/assets/skins/glock-vogue.png",
  },
  {
    id: "p250-sand-dune", gun: "P250", name: "Sand Dune",
    value: 15, rarity: "consumer", chance: 1,
    image: "/assets/skins/p250-sand-dune.png",
  },
  {
    id: "p90-sand-spray", gun: "P90", name: "Sand Spray",
    value: 18, rarity: "consumer", chance: 1,
    image: "/assets/skins/p90-sand-spray.png",
  },
  {
    id: "mp9-slide", gun: "MP9", name: "Slide",
    value: 20, rarity: "consumer", chance: 2,
    image: "/assets/skins/mp9-slide.png",
  },
  {
    id: "mp7-anodized-navy", gun: "MP7", name: "Anodized Navy",
    value: 55, rarity: "mil-spec", chance: 4,
    image: "/assets/skins/mp7-anodized-navy.png",
  },
  {
    id: "glock-high-beam", gun: "Glock-18", name: "High Beam",
    value: 40, rarity: "industrial", chance: 3,
    image: "/assets/skins/glock-high-beam.png",
  },
  {
    id: "karambit-marble-fade", gun: "Karambit", name: "Marble Fade",
    value: 2500, rarity: "knife", chance: 100,
    image: "/assets/skins/karambit-marble-fade.png",
  },
  {
    id: "butterfly-fade", gun: "Butterfly Knife", name: "Fade",
    value: 2700, rarity: "knife", chance: 100,
    image: "/assets/skins/butterfly-fade.png",
  },
  {
    id: "m9-tiger-tooth", gun: "M9 Bayonet", name: "Tiger Tooth",
    value: 1700, rarity: "knife", chance: 96,
    image: "/assets/skins/m9-tiger-tooth.png",
  },
  {
    id: "sport-vice", gun: "Sport Gloves", name: "Vice",
    value: 2100, rarity: "knife", chance: 99,
    image: "/assets/skins/sport-vice.png",
  },
  {
    id: "sport-pandoras-box", gun: "Sport Gloves", name: "Pandora's Box",
    value: 2800, rarity: "knife", chance: 100,
    image: "/assets/skins/sport-pandoras-box.png",
  },
  {
    id: "driver-king-snake", gun: "Driver Gloves", name: "King Snake",
    value: 1600, rarity: "knife", chance: 98,
    image: "/assets/skins/driver-king-snake.png",
  },
];

const skinsById = new Map(SKINS.map(skin => [skin.id, skin]));

export const CASES = [
  {
    id: "snow", name: "Ледяной Разлом", price: 250, color: "#8de8ff",
    category: "winter", maxSupply: 120,
    caseImage: "/assets/cases/snowstorm.png",
    skinIds: [
      "usp-ticket", "glock-water", "ak-redline", "awp-asiimov", "bayonet-doppler",
      "deagle-printstream", "ak-vulcan", "awp-gungnir", "m4a1s-printstream", "m4a1s-blue-phosphor",
      "usp-printstream", "glock-high-beam",
    ],
  },
  {
    id: "xmas", name: "Полярная Звезда", price: 350, color: "#55ffac",
    category: "winter", maxSupply: 90,
    caseImage: "/assets/cases/polaris.png",
    skinIds: [
      "usp-ticket", "m4-decimator", "deagle-printstream", "glock-water", "mp9-starlight",
      "ak-aquamarine", "m4a1s-hyper-beast", "glock-fade", "mp9-slide", "butterfly-fade",
    ],
  },
  {
    id: "year", name: "Наследие Дракона", price: 500, color: "#f7d17c",
    category: "exclusive", maxSupply: 75,
    caseImage: "/assets/cases/dragon-legacy.png",
    skinIds: [
      "usp-ticket", "ak-redline", "deagle-printstream", "ak-fire-serpent", "ak-inheritance",
      "awp-dragon-lore", "awp-medusa", "awp-worm-god", "m4a4-the-emperor", "p250-sand-dune",
      "driver-king-snake",
    ],
  },
  {
    id: "neon", name: "Кибер-Синдикат", price: 100, color: "#b67aff",
    category: "exclusive", maxSupply: 160,
    caseImage: "/assets/cases/neon.png",
    skinIds: [
      "usp-ticket", "glock-water", "mp9-starlight", "mac-disco", "m4-decimator",
      "ak-neon-rider", "ak-slate", "awp-lightning", "awp-neo-noir", "m4a4-neo-noir",
      "glock-vogue", "sport-vice",
    ],
  },
  {
    id: "inferno", name: "Пекло", price: 150, color: "#ff904e",
    category: "knife", maxSupply: 120,
    caseImage: "/assets/cases/inferno.png",
    skinIds: [
      "usp-ticket", "glock-water", "mac-disco", "deagle-printstream", "ak-redline",
      "bayonet-doppler", "ak-bloodsport", "awp-hyper-beast", "m4a4-howl", "m4a1s-chanticos-fire",
      "usp-kill-confirmed", "deagle-blaze", "deagle-code-red", "p90-sand-spray", "m9-tiger-tooth",
    ],
  },
  {
    id: "frost", name: "Аномалия", price: 300, color: "#90acff",
    category: "winter", maxSupply: 140,
    caseImage: "/assets/cases/anomaly.png",
    skinIds: [
      "usp-ticket", "mac-disco", "ak-redline", "m4-decimator", "awp-asiimov",
      "ak-asiimov", "ak-case-hardened", "m4a4-desolate-space", "mp7-anodized-navy", "karambit-marble-fade",
      "sport-pandoras-box",
    ],
  },
].map(({ skinIds, ...item }) => ({
  ...item,
  skins: skinIds.map(id => skinsById.get(id)),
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
