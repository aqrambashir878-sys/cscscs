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

// Каталог для симуляции. Все цены и оценки выражены в игровых баллах.
// Вес выпадения равен 1 / chance. Большое chance означает более редкий предмет.
// Порядок прежних скинов сохранён для совместимости с локальными данными.
export const SKINS = [
  {
    id: "usp-ticket", gun: "USP-S", name: "Ticket to Hell",
    value: 101, rarity: "restricted", chance: 6,
    image: "/assets/skins/usp-ticket.png",
  },
  {
    id: "glock-water", gun: "Glock-18", name: "Water Elemental",
    value: 168, rarity: "classified", chance: 6,
    image: "/assets/skins/glock-water.png",
  },
  {
    id: "mac-disco", gun: "MAC-10", name: "Disco Tech",
    value: 110, rarity: "classified", chance: 4,
    image: "/assets/skins/mac-disco.png",
  },
  {
    id: "mp9-starlight", gun: "MP9", name: "Starlight Protector",
    value: 183, rarity: "covert", chance: 4,
    image: "/assets/skins/mp9-starlight.png",
  },
  {
    id: "ak-redline", gun: "AK-47", name: "Redline",
    value: 806, rarity: "classified", chance: 6,
    image: "/assets/skins/ak-redline.png",
  },
  {
    id: "m4-decimator", gun: "M4A1-S", name: "Decimator",
    value: 335, rarity: "classified", chance: 6,
    image: "/assets/skins/m4-decimator.png",
  },
  {
    id: "awp-asiimov", gun: "AWP", name: "Asiimov",
    value: 1788, rarity: "covert", chance: 4,
    image: "/assets/skins/awp-asiimov.png",
  },
  {
    id: "deagle-printstream", gun: "Desert Eagle", name: "Printstream",
    value: 1986, rarity: "covert", chance: 5,
    image: "/assets/skins/deagle-printstream.png",
  },
  {
    id: "bayonet-doppler", gun: "Bayonet", name: "Doppler",
    value: 24000, rarity: "knife", chance: 175,
    image: "/assets/skins/bayonet-doppler.png",
  },
  {
    id: "ak-asiimov", gun: "AK-47", name: "Asiimov",
    value: 537, rarity: "covert", chance: 6,
    image: "/assets/skins/ak-asiimov.png",
  },
  {
    id: "ak-vulcan", gun: "AK-47", name: "Vulcan",
    value: 1384, rarity: "covert", chance: 5,
    image: "/assets/skins/ak-vulcan.png",
  },
  {
    id: "ak-neon-rider", gun: "AK-47", name: "Neon Rider",
    value: 1142, rarity: "covert", chance: 6,
    image: "/assets/skins/ak-neon-rider.png",
  },
  {
    id: "ak-bloodsport", gun: "AK-47", name: "Bloodsport",
    value: 1111, rarity: "covert", chance: 7,
    image: "/assets/skins/ak-bloodsport.png",
  },
  {
    id: "ak-fire-serpent", gun: "AK-47", name: "Fire Serpent",
    value: 2861, rarity: "covert", chance: 4,
    image: "/assets/skins/ak-fire-serpent.png",
  },
  {
    id: "ak-aquamarine", gun: "AK-47", name: "Aquamarine Revenge",
    value: 740, rarity: "covert", chance: 7,
    image: "/assets/skins/ak-aquamarine.png",
  },
  {
    id: "ak-inheritance", gun: "AK-47", name: "Inheritance",
    value: 1834, rarity: "covert", chance: 9,
    image: "/assets/skins/ak-inheritance.png",
  },
  {
    id: "ak-case-hardened", gun: "AK-47", name: "Case Hardened",
    value: 2259, rarity: "classified", chance: 7,
    image: "/assets/skins/ak-case-hardened.png",
  },
  {
    id: "ak-slate", gun: "AK-47", name: "Slate",
    value: 134, rarity: "restricted", chance: 6,
    image: "/assets/skins/ak-slate.png",
  },
  {
    id: "awp-dragon-lore", gun: "AWP", name: "Dragon Lore",
    value: 7668, rarity: "covert", chance: 50,
    image: "/assets/skins/awp-dragon-lore.png",
  },
  {
    id: "awp-medusa", gun: "AWP", name: "Medusa",
    value: 3178, rarity: "covert", chance: 5,
    image: "/assets/skins/awp-medusa.png",
  },
  {
    id: "awp-gungnir", gun: "AWP", name: "Gungnir",
    value: 6957, rarity: "covert", chance: 6,
    image: "/assets/skins/awp-gungnir.png",
  },
  {
    id: "awp-lightning", gun: "AWP", name: "Lightning Strike",
    value: 1574, rarity: "covert", chance: 7,
    image: "/assets/skins/awp-lightning.png",
  },
  {
    id: "awp-neo-noir", gun: "AWP", name: "Neo-Noir",
    value: 586, rarity: "covert", chance: 4,
    image: "/assets/skins/awp-neo-noir.png",
  },
  {
    id: "awp-hyper-beast", gun: "AWP", name: "Hyper Beast",
    value: 879, rarity: "covert", chance: 4,
    image: "/assets/skins/awp-hyper-beast.png",
  },
  {
    id: "awp-worm-god", gun: "AWP", name: "Worm God",
    value: 204, rarity: "restricted", chance: 5,
    image: "/assets/skins/awp-worm-god.png",
  },
  {
    id: "m4a4-howl", gun: "M4A4", name: "Howl",
    value: 3615, rarity: "contraband", chance: 7,
    image: "/assets/skins/m4a4-howl.png",
  },
  {
    id: "m4a4-the-emperor", gun: "M4A4", name: "The Emperor",
    value: 2145, rarity: "covert", chance: 20,
    image: "/assets/skins/m4a4-the-emperor.png",
  },
  {
    id: "m4a4-desolate-space", gun: "M4A4", name: "Desolate Space",
    value: 366, rarity: "classified", chance: 4,
    image: "/assets/skins/m4a4-desolate-space.png",
  },
  {
    id: "m4a4-neo-noir", gun: "M4A4", name: "Neo-Noir",
    value: 651, rarity: "covert", chance: 5,
    image: "/assets/skins/m4a4-neo-noir.png",
  },
  {
    id: "m4a1s-printstream", gun: "M4A1-S", name: "Printstream",
    value: 1246, rarity: "covert", chance: 4,
    image: "/assets/skins/m4a1s-printstream.png",
  },
  {
    id: "m4a1s-blue-phosphor", gun: "M4A1-S", name: "Blue Phosphor",
    value: 3079, rarity: "classified", chance: 20,
    image: "/assets/skins/m4a1s-blue-phosphor.png",
  },
  {
    id: "m4a1s-chanticos-fire", gun: "M4A1-S", name: "Chantico's Fire",
    value: 1294, rarity: "covert", chance: 9,
    image: "/assets/skins/m4a1s-chanticos-fire.png",
  },
  {
    id: "m4a1s-hyper-beast", gun: "M4A1-S", name: "Hyper Beast",
    value: 977, rarity: "covert", chance: 5,
    image: "/assets/skins/m4a1s-hyper-beast.png",
  },
  {
    id: "usp-kill-confirmed", gun: "USP-S", name: "Kill Confirmed",
    value: 1639, rarity: "covert", chance: 6,
    image: "/assets/skins/usp-kill-confirmed.png",
  },
  {
    id: "usp-printstream", gun: "USP-S", name: "Printstream",
    value: 406, rarity: "covert", chance: 5,
    image: "/assets/skins/usp-printstream.png",
  },
  {
    id: "deagle-blaze", gun: "Desert Eagle", name: "Blaze",
    value: 2622, rarity: "restricted", chance: 6,
    image: "/assets/skins/deagle-blaze.png",
  },
  {
    id: "deagle-code-red", gun: "Desert Eagle", name: "Code Red",
    value: 1514, rarity: "covert", chance: 20,
    image: "/assets/skins/deagle-code-red.png",
  },
  {
    id: "glock-fade", gun: "Glock-18", name: "Fade",
    value: 2632, rarity: "restricted", chance: 9,
    image: "/assets/skins/glock-fade.png",
  },
  {
    id: "glock-vogue", gun: "Glock-18", name: "Vogue",
    value: 146, rarity: "classified", chance: 4,
    image: "/assets/skins/glock-vogue.png",
  },
  {
    id: "p250-sand-dune", gun: "P250", name: "Sand Dune",
    value: 10, rarity: "consumer", chance: 6,
    image: "/assets/skins/p250-sand-dune.png",
  },
  {
    id: "p90-sand-spray", gun: "P90", name: "Sand Spray",
    value: 82, rarity: "consumer", chance: 4,
    image: "/assets/skins/p90-sand-spray.png",
  },
  {
    id: "mp9-slide", gun: "MP9", name: "Slide",
    value: 91, rarity: "consumer", chance: 5,
    image: "/assets/skins/mp9-slide.png",
  },
  {
    id: "mp7-anodized-navy", gun: "MP7", name: "Anodized Navy",
    value: 121, rarity: "mil-spec", chance: 9,
    image: "/assets/skins/mp7-anodized-navy.png",
  },
  {
    id: "glock-high-beam", gun: "Glock-18", name: "High Beam",
    value: 103, rarity: "industrial", chance: 7,
    image: "/assets/skins/glock-high-beam.png",
  },
  {
    id: "karambit-marble-fade", gun: "Karambit", name: "Marble Fade",
    value: 97000, rarity: "knife", chance: 805,
    image: "/assets/skins/karambit-marble-fade.png",
  },
  {
    id: "butterfly-fade", gun: "Butterfly Knife", name: "Fade",
    value: 150000, rarity: "knife", chance: 1000,
    image: "/assets/skins/butterfly-fade.png",
  },
  {
    id: "m9-tiger-tooth", gun: "M9 Bayonet", name: "Tiger Tooth",
    value: 32000, rarity: "knife", chance: 280,
    image: "/assets/skins/m9-tiger-tooth.png",
  },
  {
    id: "sport-vice", gun: "Sport Gloves", name: "Vice",
    value: 50000, rarity: "knife", chance: 440,
    image: "/assets/skins/sport-vice.png",
  },
  {
    id: "sport-pandoras-box", gun: "Sport Gloves", name: "Pandora's Box",
    value: 81000, rarity: "knife", chance: 660,
    image: "/assets/skins/sport-pandoras-box.png",
  },
  {
    id: "driver-king-snake", gun: "Driver Gloves", name: "King Snake",
    value: 22000, rarity: "knife", chance: 185,
    image: "/assets/skins/driver-king-snake.png",
  },
  {
    id: "p2000-chainmail", gun: "P2000", name: "Chainmail",
    value: 141, rarity: "mil-spec", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL5lYayrXIL0POjV6dlIfmdA2aZzdF6ueZhW2fqxU4k6znTn434JHnEPA9yWcR2TLIJ4UK4w9e2Nbjr4QbX2owXnyr7kGoXuSuECNR4",
  },
  {
    id: "five-seven-candy-apple", gun: "Five-SeveN", name: "Candy Apple",
    value: 166, rarity: "industrial", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3l4Dl7idN6vyRe6tSMvWXMWuZxuZi_rAwG36xxUp-t2rVwt6vdCmSPAQnDpNxQOBY5BXsxoWzZuvg5Ffdid1bjXKptD9kyfI",
  },
  {
    id: "glock-18-night", gun: "Glock-18", name: "Night",
    value: 196, rarity: "industrial", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1I4M2gYaNlNM-fB2CY1aAmtOU-S33jwEwhtWvdzIr4cHvCPwR1DZdxQrFZt0bsloLjP7jg4VGMlcsbmvNarNNc",
  },
  {
    id: "p250-metallic-ddpat", gun: "P250", name: "Metallic DDPAT",
    value: 122, rarity: "industrial", chance: 5,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwiNW0Oe8aqVjH_yaCW-Ej-9ys7UxSiqyzB4jsGnQn9f6cX6UbQ4mDZRyE-AKsxHpmtPiZe7q5wPAy9USTykR2DM",
  },
  {
    id: "ump-45-blaze", gun: "UMP-45", name: "Blaze",
    value: 139, rarity: "mil-spec", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkk4a0qB1a7s2oZKVgJeOsAm6Xyfo4srhvSi21wUoi4j_Xzt7_di6RaQ4mA5YhRuIMtEbswIDmMbzg5ACN35UFk3uW8e_n9A",
  },
  {
    id: "mp9-hot-rod", gun: "MP9", name: "Hot Rod",
    value: 162, rarity: "mil-spec", chance: 9,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f_Cxk_feqV6hkJ_iHQD7Cl7ou5rlsGyi2wBgh4WyDytmqcC6fbQAhC8chEeZZtRLrw4LlNLz8p1uJeM3XA-E",
  },
  {
    id: "galil-ar-firefight", gun: "Galil AR", name: "Firefight",
    value: 189, rarity: "restricted", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2n5rp8SNJ0PW9V6NsLPmfD3WvyOB1te9sXSinmg8YvzSCkpu3eH_EZ1IgDsR1ReYPshm6x9XnZe204VCMiIsXzS_33S0b7X5t4-dQUb1lpPOTHSUAOw",
  },
  {
    id: "sawed-off-origami", gun: "Sawed-Off", name: "Origami",
    value: 223, rarity: "mil-spec", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLin4Hl-S1d6c2tfZt-IeeWCmiWx9F5ouhuTiS6qhEutDWR1IutIyqSalBzWZQjQbUD4UaxltCzNuLgslTejYwTxSn2jCIc5n1jtbscEf1yxjZ09aw",
  },
  {
    id: "tec-9-red-quartz", gun: "Tec-9", name: "Red Quartz",
    value: 263, rarity: "restricted", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLlm5W5wiNW0PG8cbd5IfyfB32VxdF6ueZhW2e3xU13tzmAmdqsIC6TPw8hCcF3ReADuxPtl9ThNu3qtVPbjdlFny2okGoXub5yNIFB",
  },
  {
    id: "mp7-cirrus", gun: "MP7", name: "Cirrus",
    value: 162, rarity: "mil-spec", chance: 5,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8jsHf-jFk6fugaahSMP-cAmOVwOpg4t5lRi67gVMj5j6Dwtaocy6UOAIgApNyQrQOshS7lIXlMbvqslHfi41Eyi7823xK8G81tHGGql6L",
  },
  {
    id: "glock-18-moonrise", gun: "Glock-18", name: "Moonrise",
    value: 184, rarity: "restricted", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a7s2pZKtuK8_CVliF0-x3vt5kQCa9qhsipTiXpYPwJiPTcANzXJNyFOEMthXsktHhMLzl4FaK3toWn3iqhi9BvHw9su5UU6Zw-_bJz1aWcX-Jd_0",
  },
  {
    id: "desert-eagle-light-rail", gun: "Desert Eagle", name: "Light Rail",
    value: 215, rarity: "restricted", chance: 9,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk6OGRbKFsJ_yWMWKIztF6ueZhW2fhlhlw6m-GnNyvIiiXOwQoDMR2QbZe5hi5k9KxN-vhtFbciN1FnyqskGoXuU4JtHUo",
  },
  {
    id: "mp9-goo", gun: "MP9", name: "Goo",
    value: 251, rarity: "restricted", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f_jdk4uL3V6NiL8-fB2CY1aAv5LYwSn23xE4l5GrXn9aqIH-SZlMiD8MjEbYK4UW_x9TmM-Lh4FHYlcsbmqGCM0DC",
  },
  {
    id: "mag-7-bi83-spectrum", gun: "MAG-7", name: "BI83 Spectrum",
    value: 296, rarity: "restricted", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8n5G3wiVI0P-vb_NSIvmAA3KEydF6ueZhW2fml0Vw4mWGnN2udHmSOgAoCJMjQOJY4xK8k9XvPu-x5Qba2N5HzH73kGoXuQbKMJGE",
  },
  {
    id: "mp5-sd-phosphor", gun: "MP5-SD", name: "Phosphor",
    value: 349, rarity: "classified", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8jsPz-R1c_M2jePFSJvWAGm6GwOJJtPNgXxa_nBovp3PRzd-vdCqQOgYgCMYkRrECskLuwdfkZeqz5QKMjYwUnHj33SlI630__a9cBl0Wy4S-",
  },
  {
    id: "usp-s-cortex", gun: "USP-S", name: "Cortex",
    value: 232, rarity: "classified", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_u1jpN5lRi67gVNz4G7Qm938cS_Da1AhXpB1EeVb4xm4mtDjN7vj4A3b2NpGyCr52i4Y8G81tMzdoYZ7",
  },
  {
    id: "glock-18-winterized", gun: "Glock-18", name: "Winterized",
    value: 270, rarity: "mil-spec", chance: 9,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1c_M2pZKtuK8-WAm6ExNF1sexmcCW6khUz_W6Azdn6eCrBalcjXJpzE7EO5xa_l4DuNu6ws1Hb2IgUn32si39B5y11o7FVC5qcAFg",
  },
  {
    id: "cz75-auto-polymer", gun: "CZ75-Auto", name: "Polymer",
    value: 316, rarity: "mil-spec", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLyhMG1_B1a4s2tcrI_H_2VMWuZxuZi_rcwSnHjwxgh527SzI6oIHKUZ1dxA8ckTbUCskG6ldTuY-nh5FTf34JbjXKpj6qz0B4",
  },
  {
    id: "p90-module", gun: "P90", name: "Module",
    value: 372, rarity: "mil-spec", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhx8bf_Cxk_f23aahvLPWWClicyOl-pK8_Sn_rwE1x5z6AyY6qeXmRb1cgWMNwR7Ff4Bm_m9y0Przq4A3b348Q02yg2QQMyM9M",
  },
  {
    id: "famas-cyanospatter", gun: "FAMAS", name: "Cyanospatter",
    value: 438, rarity: "industrial", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3n5vh7h1T9s28baFrH_yaCW-Ej7olsbNsG3rmzEoj5m6Hz9atJC2WOg8iDJchR7JeuhfuwIbnZO3k4FHAy9USioZeSPo",
  },
  {
    id: "usp-s-blueprint", gun: "USP-S", name: "Blueprint",
    value: 462, rarity: "mil-spec", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA0tF0vPRsXzu6mwkYvzSCkpu3IiqTZgAmCJIlRLEP5BXpxtPlMOOxswPZithFyyj3iyNPvCo96r1QBb1lpPPa5SpubA",
  },
  {
    id: "ak-47-ice-coaled", gun: "AK-47", name: "Ice Coaled",
    value: 539, rarity: "classified", chance: 9,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-UGm-Zz-llj-1gSCGn2x4l5z_RyNj6JXnEbgFzXMYjEOUIsBe5m9exP-zg4leMj4pGxXn7jCJXrnE84asPq_0",
  },
  {
    id: "awp-atheris", gun: "AWP", name: "Atheris",
    value: 630, rarity: "restricted", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V7JkMPWBMWuZxuZi_rZsS3zgzU8isW3dnIr6eHKfPVAhDpojEe9YsUW4xta1Nuzm5FDci4NbjXKpmWVQppo",
  },
  {
    id: "m4a1-s-nightmare", gun: "M4A1-S", name: "Nightmare",
    value: 742, rarity: "classified", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_OGMWrEwL9lj-9gSCGnmBw1tgKJk4jxNWXCbAUpXpp0FrYPthC7k4fnZOm04laMjYxHn3r52HxJ6i065e0FVKV05OSJ2IHiKyzQ",
  },
  {
    id: "p90-shallow-grave", gun: "P90", name: "Shallow Grave",
    value: 874, rarity: "classified", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhx8bf-jFk_6v-V7dlIfyfAXCvxvx3puRWQyC0nQlpsWzUyIqvcCiVPFQnW8YmEO4P5xi6xNS2Num35FbX34lCzX7_hytK5zErvbi02RizsA",
  },
  {
    id: "aug-momentum", gun: "AUG", name: "Momentum",
    value: 862, rarity: "classified", chance: 9,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwi5Hf_jdk7uepV6liLfWdGnKd_uJ_t-l9ASi2zUp042SBno6sICrFbFMnCZR5EedftkPqk9ayMr_j71fXjo8XmXrgznQeFjVtTWM",
  },
  {
    id: "aug-arctic-wolf", gun: "AUG", name: "Arctic Wolf",
    value: 1009, rarity: "restricted", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwi5Hf_jdk7uepV7NlKeSWCGaextF6ueZhW2frxxtxsGrTw46sI33BOAUiXMElFO4L50O9xNLvNOyz4lDd3olMzX6skGoXude_sLiC",
  },
  {
    id: "five-seven-boost-protocol", gun: "Five-SeveN", name: "Boost Protocol",
    value: 1188, rarity: "restricted", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3l4Dl7idN6vyRb7dSJvmFC1iDxPhzvt5sSTygnBIpjDGMnYftby7FalV1D5QhE-EDthW8xtCyPu63tFPciYhBynn_jykfuCttte4CA6E7uvqAn_5lxU8",
  },
  {
    id: "famas-mecha-industries", gun: "FAMAS", name: "Mecha Industries",
    value: 1399, rarity: "classified", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL3n5vh7h1c_M2oaalsM8-eC2SYwNF6ueZhW2ewwx4hsm3dz46heSjCPVUjC8chEOYMtxOwkNHiYb63swXY3Y9Nn32skGoXuc3DGOrc",
  },
  {
    id: "p250-see-ya-later", gun: "P250", name: "See Ya Later",
    value: 1782, rarity: "covert", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwiFO0OL8PfRSI-mRC3WT0-F1j-1gSCGn2x9ytmzWnN6pInjGOwMlDZp0EORe5BHsx93lP7zr5wzbiI5AyXr_jS9XrnE8gQrIgng",
  },
  {
    id: "r8-revolver-fade", gun: "R8 Revolver", name: "Fade",
    value: 2100, rarity: "covert", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLjm4Dv8TRe_c2vaZtrIfSWMXWV1-F6puR7cCW6khUz_W2EnIuheSiVZgIgX8F3Ee9YthLuw9LjMePqswCL34kQzHj6iypPu351o7FV6jjqgC8",
  },
  {
    id: "usp-s-neo-noir", gun: "USP-S", name: "Neo-Noir",
    value: 2526, rarity: "covert", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA0tF4v-h7cCW6khUz_WXdmd-vI3uRPwEkApR4QuBcu0Xrk4biYr_mtQXdidlCz3r63Ska7Hx1o7FVWuokIcU",
  },
  {
    id: "ak-47-neon-revolution", gun: "AK-47", name: "Neon Revolution",
    value: 2976, rarity: "covert", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSIf6SHGSY2NF6ueZhW2e3w0524mjQzomreXqVbAAhWJF3RuZfuxC5x920Yurh7gONjY0RxHr4kGoXuT5bpI-V",
  },
  {
    id: "glock-18-bullet-queen", gun: "Glock-18", name: "Bullet Queen",
    value: 3625, rarity: "covert", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK6HLMXCR0-N3ueVsQRa_nBovp3PQydf4dXuSalUgCJZwRrILthi9kYDlMe_m4g2Ij90Um3moiXkc6SZj_a9cBgLxwlYC",
  },
  {
    id: "p90-death-by-kitty", gun: "P90", name: "Death by Kitty",
    value: 4270, rarity: "covert", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhx8bf_jdk7PO6e694LPyAMXfJkdF6ueZhW2fgkUh042jUnN2geSqTaFN2CcQmQuRfsBXtxtfkN7mztASIg91Bniv8kGoXucYQxgOQ",
  },
  {
    id: "awp-wildfire", gun: "AWP", name: "Wildfire",
    value: 4792, rarity: "covert", chance: 50,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V7NkLPSVB3WV_uJ_t-l9AX7rxhl-tmzSwomtdC6TPwQnW5UkR-YD5kK-ltCzP-Ox4FfXiNoQyyrgznQeu9L0PzQ",
  },
  {
    id: "ak-47-fuel-injector", gun: "AK-47", name: "Fuel Injector",
    value: 4211, rarity: "covert", chance: 9,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSM-WDC3WTye9kt-RtcCW6khUz_WuGy9_8dHuRbg5xW5IjQ-BYshK9mta0NLmw4lDa2o0Wni_3iy4f6np1o7FVB0pWHHg",
  },
  {
    id: "ak-47-the-empress", gun: "AK-47", name: "The Empress",
    value: 4927, rarity: "covert", chance: 20,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSJf2DHGKD0tF6ueZhW2exxEt152rWzI7_Ii-Ubw90DMB0Ee4C5xOwx9GxZbjk71PXgogWn36tkGoXudZeYvlo",
  },
  {
    id: "awp-oni-taiji", gun: "AWP", name: "Oni Taiji",
    value: 5801, rarity: "covert", chance: 33,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6xsLv6KD1icyOl-pK9vGCqwkx524G_WnNmsInyXOAVyXJJ0TbNb5EOxxIflYbzj4gDdiNlC02yg2XaKgrAq",
  },
  {
    id: "usp-s-the-traitor", gun: "USP-S", name: "The Traitor",
    value: 6834, rarity: "covert", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSJ-OsG3SA0tF-se9uSi2-lBMYvzSCkpu3eX7EP1MpApdwR-8NsxbukoXuNLnj4QOMiN8XzHn_iC8a7Spi4upRWb1lpPOCQNKXgA",
  },
  {
    id: "m4a1-s-golden-coil", gun: "M4A1-S", name: "Golden Coil",
    value: 4397, rarity: "covert", chance: 6,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_eAMWrEwL9lj_JnTiK2lxQztgKClYP9HifOOV5kFJclQ-Jb5xW-m9CxPuLq4QTfjd0XzyX6jCpL6X5o5OgDVfYn_a2Ci1rfcepqgV49FrE",
  },
  {
    id: "awp-containment-breach", gun: "AWP", name: "Containment Breach",
    value: 4797, rarity: "covert", chance: 4,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V7JkMuWAMWuZxuZi_rQ6SXq1xURysj_Vw4uhJHOVPQ8oCZt4QrRbtRi6ldPlPu_g4FHaiYNbjXKpcPI_17A",
  },
  {
    id: "m4a4-the-coalition", gun: "M4A4", name: "The Coalition",
    value: 5330, rarity: "covert", chance: 5,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiVI0P_6afBSI_-SAm6EyOF4j-1gSCGn200jt2_XnIuseX_GaFR0XpEhReULtUKxlIWzP-_gs1HZjI1NzSutiClXrnE8e4r3Ge8",
  },
  {
    id: "desert-eagle-fennec-fox", gun: "Desert Eagle", name: "Fennec Fox",
    value: 6063, rarity: "classified", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk6OGRbKFsJ_yWMWGVz-Bzs95lRi67gVN14GvRyt77cnKfagRyXsMiTeUNtRO5kYWyYr7i4lfZgoIUzX722CpO8G81tMpbNfMB",
  },
  {
    id: "talon-knife-tiger-tooth", gun: "Talon Knife", name: "Tiger Tooth",
    value: 34000, rarity: "knife", chance: 305,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWae_vp_t-R7cCahlBMgtgKJk4jxNWXFOFN1XMF0Q7FfukW7moCyN-nq7gfejopDmSn73S4c7Ctu4esDBaUt5OSJ2J-DVBrR",
  },
  {
    id: "ak-47-gold-arabesque", gun: "AK-47", name: "Gold Arabesque",
    value: 7590, rarity: "covert", chance: 4,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSJ_-fCliR0-90tfJ4WiyMmRQguynLntmvICieOARzCpMhF-BYsRe-xoHvYu_g5lSNj4NDyy2viCwY6Hlu5_FCD_Q1jEqYuQ",
  },
  {
    id: "m4a1-s-welcome-to-the-jungle", gun: "M4A1-S", name: "Welcome to the Jungle",
    value: 8433, rarity: "covert", chance: 5,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_OGMWrEwL9Jo-9oRCyMmRQguynLzYqgInjGZlcnX5ciE-IPthLrkN3hYu_ltQPW3Y1NzSn-jCpJ6ydpsvFCD_TdxQe8NQ",
  },
  {
    id: "awp-desert-hydra", gun: "AWP", name: "Desert Hydra",
    value: 9593, rarity: "covert", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf-jFk7uW-V6x0JOKSMWuZxuZi_uA7Syu2w0Ry4mqGzYypeH3DaAEnCpt0FuAK4RjrkoDgMb7mtFfcit5bjXKpX4RFZcA",
  },
  {
    id: "skeleton-knife-fade", gun: "Skeleton Knife", name: "Fade",
    value: 52000, rarity: "knife", chance: 475,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SD1iWwOpzj-1gSCGn20kjt2-En9mpcCmQag8hXsciQeJYthW9kILkMLji4g3Ygo8Uznj6jX9XrnE8raC5r1M",
  },
  {
    id: "karambit-fade", gun: "Karambit", name: "Fade",
    value: 115000, rarity: "knife", chance: 900,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SD1iWwOpzj-1gSCGn20tztm_UyIn_JHKUbgYlWMcmQ-ZcskSwldS0MOnntAfd3YlMzH35jntXrnE8SOGRGG8",
  },
];

const skinsById = new Map(SKINS.map(skin => [skin.id, skin]));

export const CASES = [
  {
    id: "snow", name: "Ледяной Разлом", price: 250, color: "#8de8ff",
    category: "winter", maxSupply: 120,
    caseImage: "/assets/cases/snowstorm.png",
    skinIds: [
      "glock-water", "mp9-starlight", "awp-worm-god", "usp-s-cortex",
      "glock-18-winterized", "cz75-auto-polymer", "p90-module", "famas-cyanospatter",
    ],
  },
  {
    id: "xmas", name: "Полярная Звезда", price: 499, color: "#55ffac",
    category: "winter", maxSupply: 90,
    caseImage: "/assets/cases/polaris.png",
    skinIds: [
      "m4-decimator", "m4a4-desolate-space", "usp-printstream", "usp-s-blueprint",
      "ak-47-ice-coaled", "awp-atheris", "m4a1-s-nightmare", "p90-shallow-grave",
    ],
  },
  {
    id: "year", name: "Наследие Дракона", price: 3999, color: "#f7d17c",
    category: "exclusive", maxSupply: 75,
    caseImage: "/assets/cases/dragon-legacy.png",
    skinIds: [
      "deagle-blaze", "ak-fire-serpent", "awp-medusa", "m4a4-howl",
      "ak-47-fuel-injector", "ak-47-the-empress", "awp-oni-taiji", "usp-s-the-traitor",
      "awp-dragon-lore",
    ],
  },
  {
    id: "neon", name: "Кибер-Синдикат", price: 199, color: "#b67aff",
    category: "exclusive", maxSupply: 160,
    caseImage: "/assets/cases/neon.png",
    skinIds: [
      "ak-slate", "glock-vogue", "mp7-cirrus", "glock-18-moonrise",
      "desert-eagle-light-rail", "mp9-goo", "mag-7-bi83-spectrum", "mp5-sd-phosphor",
    ],
  },
  {
    id: "inferno", name: "Пекло", price: 150, color: "#ff904e",
    category: "exclusive", maxSupply: 120,
    caseImage: "/assets/cases/inferno.png",
    skinIds: [
      "usp-ticket", "mac-disco", "p250-metallic-ddpat", "ump-45-blaze",
      "mp9-hot-rod", "galil-ar-firefight", "sawed-off-origami", "tec-9-red-quartz",
    ],
  },
  {
    id: "frost", name: "Аномалия", price: 799, color: "#90acff",
    category: "winter", maxSupply: 140,
    caseImage: "/assets/cases/anomaly.png",
    skinIds: [
      "ak-asiimov", "awp-neo-noir", "m4a4-neo-noir", "ak-aquamarine",
      "aug-momentum", "aug-arctic-wolf", "five-seven-boost-protocol", "famas-mecha-industries",
    ],
  },
  {
    id: "rookie", name: "Первый Заслон", price: 99, color: "#8bd9e8",
    category: "exclusive", maxSupply: 100,
    caseImage: "/assets/cases/rookie.png",
    skinIds: [
      "p250-sand-dune", "p90-sand-spray", "mp9-slide", "glock-high-beam",
      "mp7-anodized-navy", "p2000-chainmail", "five-seven-candy-apple", "glock-18-night",
    ],
  },
  {
    id: "ember", name: "Огненный Рубеж", price: 1199, color: "#fe7863",
    category: "exclusive", maxSupply: 100,
    caseImage: "/assets/cases/ember.png",
    skinIds: [
      "ak-redline", "awp-hyper-beast", "m4a1s-hyper-beast", "ak-bloodsport",
      "m4a1s-chanticos-fire", "deagle-code-red", "p250-see-ya-later", "r8-revolver-fade",
    ],
  },
  {
    id: "pulse", name: "Неоновый Импульс", price: 1699, color: "#ed75fd",
    category: "exclusive", maxSupply: 100,
    caseImage: "/assets/cases/pulse.png",
    skinIds: [
      "ak-neon-rider", "m4a1s-printstream", "ak-vulcan", "awp-lightning",
      "ak-inheritance", "m4a4-the-emperor", "usp-s-neo-noir", "ak-47-neon-revolution",
    ],
  },
  {
    id: "elite", name: "Элитный Штурм", price: 2499, color: "#c7a6ff",
    category: "exclusive", maxSupply: 100,
    caseImage: "/assets/cases/elite.png",
    skinIds: [
      "usp-kill-confirmed", "awp-asiimov", "deagle-printstream", "ak-case-hardened",
      "glock-fade", "m4a1s-blue-phosphor", "glock-18-bullet-queen", "p90-death-by-kitty",
      "awp-wildfire",
    ],
  },
  {
    id: "arsenal", name: "Клинки Северного Ветра", price: 6499, color: "#75e4c4",
    category: "knife", maxSupply: 100,
    caseImage: "/assets/cases/arsenal.png",
    skinIds: [
      "m4a1-s-golden-coil", "awp-containment-breach", "m4a4-the-coalition", "desert-eagle-fennec-fox",
      "bayonet-doppler", "m9-tiger-tooth", "driver-king-snake", "sport-vice",
      "talon-knife-tiger-tooth",
    ],
  },
  {
    id: "crown", name: "Ледяная Корона", price: 9999, color: "#ffca73",
    category: "knife", maxSupply: 100,
    caseImage: "/assets/cases/crown.png",
    skinIds: [
      "awp-gungnir", "ak-47-gold-arabesque", "m4a1-s-welcome-to-the-jungle", "awp-desert-hydra",
      "skeleton-knife-fade", "sport-pandoras-box", "karambit-marble-fade", "karambit-fade",
      "butterfly-fade",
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
  { id: 101, host: "SnowFox", icon: "🦊", budget: 1200, caseId: "snow", count: 3 },
  { id: 102, host: "FrostByte", icon: "🧊", budget: 2000, caseId: "neon", count: 5 },
  { id: 103, host: "WinterWolf", icon: "🐺", budget: 500, caseId: "inferno", count: 3 },
];
