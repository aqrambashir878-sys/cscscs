export const CASES = [
  { id: 'snow', name: 'Snowstorm', price: 250, color: '#8de8ff', emoji: '❄️', rarity: 'Winter' },
  { id: 'xmas', name: 'Christmas', price: 350, color: '#55ffac', emoji: '🎄', rarity: 'Winter' },
  { id: 'year', name: '2027 Edition', price: 500, color: '#f7d17c', emoji: '🎁', rarity: 'Special' },
  { id: 'neon', name: 'Neon', price: 100, color: '#b67aff', emoji: '💜', rarity: 'Neon' },
  { id: 'inferno', name: 'Inferno', price: 150, color: '#ff904e', emoji: '🔥', rarity: 'Inferno' },
  { id: 'frost', name: 'Frost', price: 300, color: '#75caff', emoji: '🧊', rarity: 'Winter' },
];

export const SKINS = [
  { gun: 'USP-S', name: 'Ticket to Hell', value: 25, color: '#4b69ff' },
  { gun: 'Glock-18', name: 'Water Elemental', value: 45, color: '#8847ff' },
  { gun: 'MAC-10', name: 'Disco Tech', value: 80, color: '#b67aff' },
  { gun: 'MP9', name: 'Starlight Protector', value: 120, color: '#d32ce6' },
  { gun: 'AK-47', name: 'Redline', value: 180, color: '#d32ce6' },
  { gun: 'M4A1-S', name: 'Decimator', value: 220, color: '#d32ce6' },
  { gun: 'AWP', name: 'Asiimov', value: 450, color: '#eb4b4b' },
  { gun: 'Desert Eagle', name: 'Printstream', value: 600, color: '#eb4b4b' },
];

export const QUESTIONS = [
  { question: 'На какой карте находится локация Outside?', options: ['Mirage', 'Nuke', 'Inferno', 'Anubis'], correct: 1 },
  { question: 'На какой карте находится Banana?', options: ['Overpass', 'Dust II', 'Inferno', 'Ancient'], correct: 2 },
  { question: 'Как называется игровой движок Counter-Strike 2?', options: ['Unreal Engine', 'Source 2', 'Unity', 'Frostbite'], correct: 1 },
  { question: 'В каком году вышла Counter-Strike 2?', options: ['2021', '2022', '2024', '2023'], correct: 3 },
  { question: 'Сколько игроков в одной команде стандартного матча CS2?', options: ['4', '6', '5', '7'], correct: 2 },
];

export const INITIAL_ROOMS = [
  { id: 101, host: 'SnowFox', icon: '🦊', budget: 1200, caseId: 'snow', count: 3 },
  { id: 102, host: 'FrostByte', icon: '🧊', budget: 2000, caseId: 'neon', count: 5 },
  { id: 103, host: 'WinterWolf', icon: '🐺', budget: 500, caseId: 'inferno', count: 3 },
];
