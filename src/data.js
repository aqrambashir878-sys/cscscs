export const CATEGORIES = {
  budget: 'Бюджетный сегмент',
  mid: 'Средний сегмент',
  high: 'Высокий сегмент',
  vip: 'VIP и Хайроллер-сегмент',
  winter: 'Зимние',
  knife: 'Ножевые',
  exclusive: 'Эксклюзивные',
  premium: 'Премиум',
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

export const SKINS = [
  { id: "p250-sand-dune", gun: "P250", name: "Sand Dune", value: 10, rarity: "consumer", chance: 1, image: "/assets/skins/p250-sand-dune.png" },
  { id: "glock-high-beam", gun: "Glock-18", name: "High Beam", value: 25, rarity: "industrial", chance: 2, image: "/assets/skins/glock-high-beam.png" },
  { id: "p90-sand-spray", gun: "P90", name: "Sand Spray", value: 15, rarity: "consumer", chance: 2, image: "/assets/skins/p90-sand-spray.png" },
  { id: "mp9-slide", gun: "MP9", name: "Slide", value: 20, rarity: "consumer", chance: 3, image: "/assets/skins/mp9-slide.png" },
  { id: "usp-ticket", gun: "USP-S", name: "Ticket to Hell", value: 45, rarity: "restricted", chance: 4, image: "/assets/skins/usp-ticket.png" },
  { id: "glock-water", gun: "Glock-18", name: "Water Elemental", value: 60, rarity: "classified", chance: 5, image: "/assets/skins/glock-water.png" },
  { id: "mac-disco", gun: "MAC-10", name: "Disco Tech", value: 80, rarity: "classified", chance: 6, image: "/assets/skins/mac-disco.png" },
  { id: "mp7-anodized-navy", gun: "MP7", name: "Anodized Navy", value: 55, rarity: "mil-spec", chance: 6, image: "/assets/skins/mp7-anodized-navy.png" },
  { id: "ak-slate", gun: "AK-47", name: "Slate", value: 90, rarity: "restricted", chance: 7, image: "/assets/skins/ak-slate.png" },
  { id: "glock-vogue", gun: "Glock-18", name: "Vogue", value: 120, rarity: "classified", chance: 8, image: "/assets/skins/glock-vogue.png" },
  { id: "mp9-starlight", gun: "MP9", name: "Starlight Protector", value: 150, rarity: "covert", chance: 10, image: "/assets/skins/mp9-starlight.png" },
  { id: "ak-redline", gun: "AK-47", name: "Redline", value: 200, rarity: "classified", chance: 11, image: "/assets/skins/ak-redline.png" },
  { id: "m4-decimator", gun: "M4A1-S", name: "Decimator", value: 250, rarity: "classified", chance: 12, image: "/assets/skins/m4-decimator.png" },
  { id: "m4a4-desolate-space", gun: "M4A4", name: "Desolate Space", value: 300, rarity: "classified", chance: 14, image: "/assets/skins/m4a4-desolate-space.png" },
  { id: "awp-worm-god", gun: "AWP", name: "Worm God", value: 120, rarity: "restricted", chance: 8, image: "/assets/skins/awp-worm-god.png" },
  { id: "usp-printstream", gun: "USP-S", name: "Printstream", value: 400, rarity: "covert", chance: 15, image: "/assets/skins/usp-printstream.png" },
  { id: "awp-neo-noir", gun: "AWP", name: "Neo-Noir", value: 450, rarity: "covert", chance: 16, image: "/assets/skins/awp-neo-noir.png" },
  { id: "ak-asiimov", gun: "AK-47", name: "Asiimov", value: 500, rarity: "covert", chance: 18, image: "/assets/skins/ak-asiimov.png" },
  { id: "deagle-code-red", gun: "Desert Eagle", name: "Code Red", value: 550, rarity: "covert", chance: 19, image: "/assets/skins/deagle-code-red.png" },
  { id: "awp-asiimov", gun: "AWP", name: "Asiimov", value: 600, rarity: "covert", chance: 20, image: "/assets/skins/awp-asiimov.png" },
  { id: "m4a1s-chanticos-fire", gun: "M4A1-S", name: "Chantico's Fire", value: 650, rarity: "covert", chance: 21, image: "/assets/skins/m4a1s-chanticos-fire.png" },
  { id: "ak-vulcan", gun: "AK-47", name: "Vulcan", value: 700, rarity: "covert", chance: 22, image: "/assets/skins/ak-vulcan.png" },
  { id: "m4a4-the-emperor", gun: "M4A4", name: "The Emperor", value: 750, rarity: "covert", chance: 24, image: "/assets/skins/m4a4-the-emperor.png" },
  { id: "m4a1s-hyper-beast", gun: "M4A1-S", name: "Hyper Beast", value: 800, rarity: "covert", chance: 25, image: "/assets/skins/m4a1s-hyper-beast.png" },
  { id: "ak-neon-rider", gun: "AK-47", name: "Neon Rider", value: 850, rarity: "covert", chance: 26, image: "/assets/skins/ak-neon-rider.png" },
  { id: "usp-kill-confirmed", gun: "USP-S", name: "Kill Confirmed", value: 900, rarity: "covert", chance: 27, image: "/assets/skins/usp-kill-confirmed.png" },
  { id: "deagle-blaze", gun: "Desert Eagle", name: "Blaze", value: 1000, rarity: "restricted", chance: 28, image: "/assets/skins/deagle-blaze.png" },
  { id: "m4a1s-blue-phosphor", gun: "M4A1-S", name: "Blue Phosphor", value: 1100, rarity: "classified", chance: 30, image: "/assets/skins/m4a1s-blue-phosphor.png" },
  { id: "ak-bloodsport", gun: "AK-47", name: "Bloodsport", value: 1200, rarity: "covert", chance: 32, image: "/assets/skins/ak-bloodsport.png" },
  { id: "glock-fade", gun: "Glock-18", name: "Fade", value: 1300, rarity: "restricted", chance: 34, image: "/assets/skins/glock-fade.png" },
  { id: "ak-inheritance", gun: "AK-47", name: "Inheritance", value: 1400, rarity: "covert", chance: 36, image: "/assets/skins/ak-inheritance.png" },
  { id: "ak-aquamarine", gun: "AK-47", name: "Aquamarine Revenge", value: 1500, rarity: "covert", chance: 38, image: "/assets/skins/ak-aquamarine.png" },
  { id: "m4a4-howl", gun: "M4A4", name: "Howl", value: 1600, rarity: "contraband", chance: 40, image: "/assets/skins/m4a4-howl.png" },
  { id: "m4a1s-printstream", gun: "M4A1-S", name: "Printstream", value: 1700, rarity: "covert", chance: 42, image: "/assets/skins/m4a1s-printstream.png" },
  { id: "awp-lightning", gun: "AWP", name: "Lightning Strike", value: 1800, rarity: "covert", chance: 44, image: "/assets/skins/awp-lightning.png" },
  { id: "ak-case-hardened", gun: "AK-47", name: "Case Hardened", value: 1900, rarity: "classified", chance: 46, image: "/assets/skins/ak-case-hardened.png" },
  { id: "ak-fire-serpent", gun: "AK-47", name: "Fire Serpent", value: 2000, rarity: "covert", chance: 48, image: "/assets/skins/ak-fire-serpent.png" },
  { id: "deagle-printstream", gun: "Desert Eagle", name: "Printstream", value: 2100, rarity: "covert", chance: 50, image: "/assets/skins/deagle-printstream.png" },
  { id: "awp-hyper-beast", gun: "AWP", name: "Hyper Beast", value: 2200, rarity: "covert", chance: 52, image: "/assets/skins/awp-hyper-beast.png" },
  { id: "awp-medusa", gun: "AWP", name: "Medusa", value: 2300, rarity: "covert", chance: 54, image: "/assets/skins/awp-medusa.png" },
  { id: "m4a4-neo-noir", gun: "M4A4", name: "Neo-Noir", value: 2400, rarity: "covert", chance: 56, image: "/assets/skins/m4a4-neo-noir.png" },
  { id: "awp-gungnir", gun: "AWP", name: "Gungnir", value: 2500, rarity: "covert", chance: 58, image: "/assets/skins/awp-gungnir.png" },
  { id: "awp-dragon-lore", gun: "AWP", name: "Dragon Lore", value: 2600, rarity: "covert", chance: 60, image: "/assets/skins/awp-dragon-lore.png" },
  { id: "bayonet-doppler", gun: "Bayonet", name: "Doppler", value: 3000, rarity: "knife", chance: 70, image: "/assets/skins/bayonet-doppler.png" },
  { id: "m9-tiger-tooth", gun: "M9 Bayonet", name: "Tiger Tooth", value: 3200, rarity: "knife", chance: 72, image: "/assets/skins/m9-tiger-tooth.png" },
  { id: "driver-king-snake", gun: "Driver Gloves", name: "King Snake", value: 3400, rarity: "knife", chance: 74, image: "/assets/skins/driver-king-snake.png" },
  { id: "sport-vice", gun: "Sport Gloves", name: "Vice", value: 3600, rarity: "knife", chance: 76, image: "/assets/skins/sport-vice.png" },
  { id: "butterfly-fade", gun: "Butterfly Knife", name: "Fade", value: 3800, rarity: "knife", chance: 78, image: "/assets/skins/butterfly-fade.png" },
  { id: "karambit-marble-fade", gun: "Karambit", name: "Marble Fade", value: 4000, rarity: "knife", chance: 80, image: "/assets/skins/karambit-marble-fade.png" },
  { id: "sport-pandoras-box", gun: "Sport Gloves", name: "Pandora's Box", value: 4200, rarity: "knife", chance: 82, image: "/assets/skins/sport-pandoras-box.png" },
];

const skinsById = new Map(SKINS.map(skin => [skin.id, skin]));

export const CASES = [
  // Бюджетный сегмент
  { id: "eco-spin", name: "Эко-спин", price: 15, color: "#a5b1c2", category: "budget", maxSupply: 2000, caseImage: "/assets/cases/default.png", skinIds: ["p250-sand-dune", "p90-sand-spray", "glock-high-beam", "mp9-slide", "usp-ticket", "glock-water", "mp7-anodized-navy", "mp9-starlight"] },
  { id: "pistol-bank", name: "Пистолетный банк", price: 35, color: "#5e98d9", category: "budget", maxSupply: 1800, caseImage: "/assets/cases/default.png", skinIds: ["p250-sand-dune", "glock-high-beam", "p90-sand-spray", "mp9-slide", "usp-ticket", "glock-water", "mp7-anodized-navy", "mp9-starlight"] },
  { id: "lucky-deagle", name: "Счастливый дигл", price: 59, color: "#8847ff", category: "budget", maxSupply: 1500, caseImage: "/assets/cases/default.png", skinIds: ["p250-sand-dune", "glock-high-beam", "p90-sand-spray", "mp9-slide", "usp-ticket", "glock-water", "mp7-anodized-navy", "mp9-starlight"] },
  { id: "lucky-shot", name: "Фартовый прострел", price: 99, color: "#4b69ff", category: "budget", maxSupply: 1300, caseImage: "/assets/cases/default.png", skinIds: ["p250-sand-dune", "glock-high-beam", "p90-sand-spray", "mp9-slide", "usp-ticket", "glock-water", "mp7-anodized-navy", "mp9-starlight"] },

  // Средний сегмент
  { id: "lucky-one-tap", name: "Лаки Ван-Тап", price: 149, color: "#55ffac", category: "mid", maxSupply: 1000, caseImage: "/assets/cases/default.png", skinIds: ["usp-ticket", "mp7-anodized-navy", "glock-water", "mac-disco", "ak-slate", "glock-vogue", "awp-worm-god", "mp9-starlight", "usp-kill-confirmed"] },
  { id: "mid-risk", name: "Риск на миду", price: 249, color: "#f7d17c", category: "mid", maxSupply: 800, caseImage: "/assets/cases/default.png", skinIds: ["glock-water", "mac-disco", "ak-slate", "glock-vogue", "awp-worm-god", "mp9-starlight", "ak-redline", "m4-decimator", "m4a4-the-emperor"] },
  { id: "smoke-jackpot", name: "Джекпот в дыму", price: 399, color: "#ff904e", category: "mid", maxSupply: 700, caseImage: "/assets/cases/default.png", skinIds: ["mac-disco", "ak-slate", "glock-vogue", "awp-worm-god", "mp9-starlight", "ak-redline", "m4-decimator", "m4a4-desolate-space", "m4a1s-hyper-beast"] },
  { id: "force-buy", name: "Форс-бай на последние", price: 599, color: "#b67aff", category: "mid", maxSupply: 600, caseImage: "/assets/cases/default.png", skinIds: ["usp-ticket", "ak-slate", "glock-vogue", "awp-worm-god", "mp9-starlight", "ak-redline", "m4-decimator", "m4a4-desolate-space", "usp-kill-confirmed"] },
  { id: "full-buy", name: "Фулл-бай", price: 899, color: "#8de8ff", category: "mid", maxSupply: 500, caseImage: "/assets/cases/default.png", skinIds: ["usp-ticket", "mp7-anodized-navy", "mac-disco", "mp9-starlight", "ak-redline", "m4-decimator", "m4a4-desolate-space", "awp-worm-god", "usp-kill-confirmed"] },

  // Высокий сегмент
  { id: "clutch-bet", name: "Ставка на клач", price: 1490, color: "#d32ce6", category: "high", maxSupply: 300, caseImage: "/assets/cases/default.png", skinIds: ["glock-vogue", "awp-worm-god", "mp9-starlight", "ak-redline", "m4-decimator", "m4a4-desolate-space", "usp-printstream", "awp-neo-noir", "awp-gungnir"] },
  { id: "all-in-b", name: "Олл-ин на Б", price: 2490, color: "#eb4b4b", category: "high", maxSupply: 200, caseImage: "/assets/cases/default.png", skinIds: ["mp9-starlight", "ak-redline", "m4-decimator", "m4a4-desolate-space", "usp-printstream", "awp-neo-noir", "ak-asiimov", "deagle-code-red", "awp-dragon-lore"] },
  { id: "gabe-case", name: "Кейс Гейба", price: 3990, color: "#e4ae39", category: "high", maxSupply: 100, caseImage: "/assets/cases/default.png", skinIds: ["ak-redline", "m4-decimator", "m4a4-desolate-space", "usp-printstream", "awp-neo-noir", "ak-asiimov", "awp-asiimov", "m4a1s-chanticos-fire", "bayonet-doppler"] },
  { id: "secret-kush", name: "Тайный куш", price: 5990, color: "#ffd700", category: "high", maxSupply: 80, caseImage: "/assets/cases/default.png", skinIds: ["deagle-code-red", "awp-asiimov", "m4a1s-chanticos-fire", "ak-vulcan", "m4a4-the-emperor", "m4a1s-hyper-beast", "ak-neon-rider", "usp-kill-confirmed", "karambit-marble-fade"] },

  // VIP и Хайроллер-сегмент
  { id: "overtime-jackpot", name: "Овертайм Джекпот", price: 9990, color: "#ff00ff", category: "vip", maxSupply: 50, caseImage: "/assets/cases/default.png", skinIds: ["ak-asiimov", "deagle-code-red", "awp-asiimov", "m4a1s-chanticos-fire", "ak-vulcan", "m4a4-the-emperor", "m4a1s-hyper-beast", "ak-neon-rider", "bayonet-doppler"] },
  { id: "knife-bank", name: "Ножевой банк", price: 14900, color: "#ffd700", category: "vip", maxSupply: 30, caseImage: "/assets/cases/default.png", skinIds: ["ak-asiimov", "deagle-code-red", "awp-asiimov", "m4a1s-chanticos-fire", "m4a4-the-emperor", "m4a1s-hyper-beast", "usp-kill-confirmed", "m4a1s-blue-phosphor", "butterfly-fade"] },
  { id: "major-lodge", name: "Ложа Мейджора (VIP)", price: 24900, color: "#00ff88", category: "vip", maxSupply: 20, caseImage: "/assets/cases/default.png", skinIds: ["ak-vulcan", "ak-neon-rider", "usp-kill-confirmed", "deagle-blaze", "ak-bloodsport", "ak-inheritance", "ak-aquamarine", "m4a4-howl", "karambit-marble-fade"] },
  { id: "cobblestone-gold", name: "Золото Кобблстоуна", price: 49900, color: "#e4ae39", category: "vip", maxSupply: 10, caseImage: "/assets/cases/default.png", skinIds: ["m4a1s-blue-phosphor", "ak-bloodsport", "glock-fade", "ak-aquamarine", "m4a4-howl", "m4a1s-printstream", "awp-lightning", "ak-fire-serpent", "butterfly-fade"] },
  { id: "dragon-lore-fortune", name: "Драгон Лор Фортуна", price: 99900, color: "#ff4500", category: "vip", maxSupply: 5, caseImage: "/assets/cases/default.png", skinIds: ["ak-aquamarine", "m4a4-howl", "m4a1s-printstream", "awp-lightning", "ak-case-hardened", "ak-fire-serpent", "deagle-printstream", "awp-medusa", "sport-pandoras-box"] },

  // Старые кейсы (оставляем)
  { id: "starter", name: "Стартовый", price: 99, color: "#a5b1c2", category: "budget", maxSupply: 1000, caseImage: "/assets/cases/starter.png", skinIds: ["p250-sand-dune", "glock-high-beam", "p90-sand-spray", "mp9-slide", "usp-ticket"] },
  { id: "snow", name: "Ледяной Разлом", price: 250, color: "#8de8ff", category: "winter", maxSupply: 120, caseImage: "/assets/cases/snowstorm.png", skinIds: ["p250-sand-dune", "usp-ticket", "glock-water", "ak-redline", "awp-asiimov", "bayonet-doppler", "deagle-printstream"] },
  { id: "frost", name: "Аномалия", price: 500, color: "#90acff", category: "winter", maxSupply: 140, caseImage: "/assets/cases/anomaly.png", skinIds: ["mp9-slide", "mac-disco", "ak-redline", "m4-decimator", "awp-asiimov", "ak-asiimov", "ak-case-hardened", "m4a4-desolate-space", "karambit-marble-fade"] },
  { id: "xmas", name: "Полярная Звезда", price: 750, color: "#55ffac", category: "winter", maxSupply: 90, caseImage: "/assets/cases/polaris.png", skinIds: ["p250-sand-dune", "usp-ticket", "m4-decimator", "deagle-printstream", "glock-water", "mp9-starlight", "ak-aquamarine", "m4a1s-hyper-beast", "glock-fade", "butterfly-fade"] },
  { id: "neon", name: "Кибер-Синдикат", price: 1000, color: "#b67aff", category: "exclusive", maxSupply: 160, caseImage: "/assets/cases/neon.png", skinIds: ["usp-ticket", "glock-water", "mp9-starlight", "mac-disco", "m4-decimator", "ak-neon-rider", "ak-slate", "awp-lightning", "awp-neo-noir", "m4a4-neo-noir", "sport-vice"] },
  { id: "year", name: "Наследие Дракона", price: 1500, color: "#f7d17c", category: "exclusive", maxSupply: 75, caseImage: "/assets/cases/dragon-legacy.png", skinIds: ["usp-ticket", "ak-redline", "deagle-printstream", "ak-fire-serpent", "ak-inheritance", "awp-dragon-lore", "awp-medusa", "awp-worm-god", "m4a4-the-emperor", "driver-king-snake"] },
  { id: "inferno", name: "Пекло", price: 2000, color: "#ff904e", category: "knife", maxSupply: 120, caseImage: "/assets/cases/inferno.png", skinIds: ["usp-ticket", "glock-water", "mac-disco", "deagle-printstream", "ak-redline", "bayonet-doppler", "ak-bloodsport", "awp-hyper-beast", "m4a4-howl", "m4a1s-chanticos-fire", "m9-tiger-tooth"] },
  { id: "elite", name: "Элитный", price: 3000, color: "#ffd700", category: "premium", maxSupply: 50, caseImage: "/assets/cases/elite.png", skinIds: ["ak-redline", "awp-asiimov", "deagle-printstream", "ak-vulcan", "awp-gungnir", "m4a1s-printstream", "m4a1s-blue-phosphor", "usp-printstream", "m9-tiger-tooth", "karambit-marble-fade"] },
  { id: "cyber", name: "Киберпанк", price: 5000, color: "#ff00ff", category: "premium", maxSupply: 40, caseImage: "/assets/cases/cyber.png", skinIds: ["ak-neon-rider", "awp-neo-noir", "m4a4-neo-noir", "glock-vogue", "sport-vice", "butterfly-fade", "sport-pandoras-box"] },
  { id: "fire", name: "Огненный", price: 7000, color: "#ff0000", category: "premium", maxSupply: 30, caseImage: "/assets/cases/fire.png", skinIds: ["ak-fire-serpent", "deagle-blaze", "awp-hyper-beast", "m4a1s-chanticos-fire", "m4a4-howl", "karambit-marble-fade"] },
  { id: "dragon", name: "Дракон", price: 9999, color: "#00ff00", category: "premium", maxSupply: 10, caseImage: "/assets/cases/dragon.png", skinIds: ["awp-dragon-lore", "awp-gungnir", "awp-medusa", "m4a4-howl", "butterfly-fade", "sport-pandoras-box"] },
].map(({ skinIds, ...item }) => ({
  ...item,
  skins: skinIds.map(id => skinsById.get(id)),
}));

export const QUESTIONS = [
  { question: 'На какой карте находится локация Outside?', options: ['Mirage', 'Nuke', 'Inferno', 'Anubis'], correct: 1 },
  { question: 'На какой карте находится Banana?', options: ['Overpass', 'Dust II', 'Inferno', 'Ancient'], correct: 2 },
  { question: 'Как называется игровой движок Counter-Strike 2?', options: ['Unreal Engine', 'Source 2', 'Unity', 'Frostbite'], correct: 1 },
  { question: 'В каком году вышла Counter-Strike 2?', options: ['2021', '2022', '2024', '2023'], correct: 3 },
  { question: 'Сколько игроков в одной команде стандартного матча CS2?', options: ['4', '6', '5', '7'], correct: 2 },
  { question: 'Какая карта известна двумя расположенными друг над другом плентами?', options: ['Inferno', 'Dust II', 'Mirage', 'Nuke'], correct: 3 },
  { question: 'Что устанавливает команда T в режиме Bomb Defusal?', options: ['C4', 'Decoy', 'Smoke', 'Kit'], correct: 0 },
  { question: 'Какой предмет ускоряет обезвреживание бомбы?', options: ['Бронежилет', 'Defuse Kit', 'Шлем', 'Тазер'], correct: 1 },
  { question: 'Какая граната создаёт дымовую завесу?', options: ['Flashbang', 'HE', 'Smoke', 'Decoy'], correct: 2 },
  { question: 'Какая граната ослепляет игроков?', options: ['Smoke', 'HE', 'Molotov', 'Flashbang'], correct: 3 },
  { question: 'Какое из этих орудий — снайперская винтовка?', options: ['MAC-10', 'MP9', 'AWP', 'Nova'], correct: 2 },
  { question: 'Сколько игроков в команде в режиме Wingman?', options: ['3', '4', '5', '2'], correct: 3 },
  { question: 'Кто выиграл первый Major по CS2?', options: ['FaZe', 'NAVI', 'G2', 'Vitality'], correct: 1 },
  { question: 'В каком году прошёл первый Major по CS2?', options: ['2022', '2023', '2025', '2024'], correct: 3 },
  { question: 'Какая компания разработала Counter-Strike 2?', options: ['Valve', 'Riot Games', 'Ubisoft', 'Epic Games'], correct: 0 },
];

export const INITIAL_ROOMS = [
  { id: 101, host: 'SnowFox', icon: '🦊', budget: 1200, caseId: 'snow', count: 3 },
  { id: 102, host: 'FrostByte', icon: '🧊', budget: 2000, caseId: 'neon', count: 5 },
  { id: 103, host: 'WinterWolf', icon: '🐺', budget: 500, caseId: 'inferno', count: 3 },
];
