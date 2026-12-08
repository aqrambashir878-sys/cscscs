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

// Изображения и названия взяты из skins.json ByMykel/CSGO-API.
// Порядок первых девяти записей нужен для переноса старых коллекций.
// value — условная стоимость в BC. Вес выпадения равен 1 / chance.
export const SKINS = [
  {
    id: "usp-ticket", gun: "USP-S", name: "Ticket to Hell",
    value: 25, rarity: "restricted", chance: 1,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_vp5j-lsQyWMmRQguynLzt_8JXiVOwF2AsF4R-ECshftltKxZe6x41CKjotExST8jn8f7ilr5PFCD_TZVvgG5g",
  },
  {
    id: "glock-water", gun: "Glock-18", name: "Water Elemental",
    value: 45, rarity: "classified", chance: 3,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK72fB3aFxP11te99cCW6khUz_TjVyompc3-QOFR2DJQkFOMJtBbqk9LlY-7n5QLZjtkTxCWqhixPv311o7FVIf8eASQ",
  },
  {
    id: "mac-disco", gun: "MAC-10", name: "Disco Tech",
    value: 80, rarity: "classified", chance: 6,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8n5WxrR1Y-s2jaac8cM-dD2SCxNF6ueZhW2frkR5z4m_SyY37cnKRblIpW5smQOcO4EW7lYa1ZOjgtFCLg4wXnn72kGoXuTa4h8QB",
  },
  {
    id: "mp9-starlight", gun: "MP9", name: "Starlight Protector",
    value: 120, rarity: "covert", chance: 16,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f-jFk4uL3V7d5IeKfB2CY1dF6ueZhW2flkUtztz_SzYypJSqRalUhDJNwQO4PsBXtx9HkN-K37w3bgohGmHn3kGoXuZ3lRdvF",
  },
  {
    id: "ak-redline", gun: "AK-47", name: "Redline",
    value: 180, rarity: "classified", chance: 8,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzedxuPUnFniykEtzsWWBzoyuIiifaAchDZUjTOZe4RC_w4buM-6z7wzbgokUyzK-0H08hRGDMA",
  },
  {
    id: "m4-decimator", gun: "M4A1-S", name: "Decimator",
    value: 220, rarity: "classified", chance: 10,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_eAMWrEwL9JtORqRiSygRI1jDGMnYftb3iUb1dxW5ImFLNftxCxktflZLm2tgaP2otGyn_-hytOvy9q5elQV_A7uvqA6CRSoZY",
  },
  {
    id: "awp-asiimov", gun: "AWP", name: "Asiimov",
    value: 450, rarity: "covert", chance: 45,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6V-Kf2cGFidxOp_pewnF3nhxEt0sGnSzN76dH3GOg9xC8FyEORftRe-x9PuYurq71bW3d8UnjK-0H0YSTpMGQ",
  },
  {
    id: "deagle-printstream", gun: "Desert Eagle", name: "Printstream",
    value: 600, rarity: "covert", chance: 45,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7OeRbKFsJ8-DHG6e1f1iouRoQha_nBovp3OGmdeqInyVP1V0XsYlRbEI50a5wNyzZr605AyI3t5MmCSohylAuC89_a9cBoMY9UkV",
  },
  {
    id: "bayonet-doppler", gun: "Bayonet", name: "Doppler",
    value: 1500, rarity: "knife", chance: 100,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6ZhIfOYHmKR0-JJveB7TSW2nAcitwKJk4jxNWWVZ1AmDJIlQuZcu0btx9e0Y-205gOL3dhGzS333CpBvHxi6ucEBfcg5OSJ2MqXuBCE",
  },
  {
    id: "ak-asiimov", gun: "AK-47", name: "Asiimov",
    value: 420, rarity: "covert", chance: 34,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSIeOaB2qf19F6ueZhW2e2wEt-t2jcytf6dymSO1JxA5oiRecLsRa5kIfkYr-241aLgotHz3-rkGoXuUp8oX57",
  },
  {
    id: "ak-vulcan", gun: "AK-47", name: "Vulcan",
    value: 590, rarity: "covert", chance: 47,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSMuWRDGKC_uJ_t-l9AXCxxEh14zjTztivci2ePQZ2W8NzTecD4BKwloLiYeqxtAOIj9gUyyngznQeF7I6QE8",
  },
  {
    id: "ak-neon-rider", gun: "AK-47", name: "Neon Rider",
    value: 510, rarity: "covert", chance: 38,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlV6poL_6sHG6UxPxJvOhuRz39xkQhsTnVzoygdy7Ea1UoCZQkRe9bs0brl9TvN-m0tVHYjY5CyS35jjQJsHhk4o5zcA",
  },
  {
    id: "ak-bloodsport", gun: "AK-47", name: "Bloodsport",
    value: 490, rarity: "covert", chance: 36,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSIvycAWOD0eFkpN5lRi67gVN15mmDw9egci_EPFAkDMQlTeZe4EXplNa0Yrvr5wbd345GyHioiC4b8G81tFuqg_k_",
  },
  {
    id: "ak-fire-serpent", gun: "AK-47", name: "Fire Serpent",
    value: 1400, rarity: "covert", chance: 79,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0PSneqF-JeKDC2mE_u995LZWTTuygxIYvzSCkpu3cnvFPQB2DpUkROFY4Rntw93lP7i241DbiI1BxSuviHlKunk_6-sHU71lpPMTRLyP4Q",
  },
  {
    id: "ak-aquamarine", gun: "AK-47", name: "Aquamarine Revenge",
    value: 360, rarity: "covert", chance: 29,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-GHGaXxNF3vPVWQyC0nQlp4WvVzturJ3qVb1B1DMd3Q7EO5xW_l9O2ZOLg5gyP2N9BxST_jXwY7TErvbj-FmM1dA",
  },
  {
    id: "ak-inheritance", gun: "AK-47", name: "Inheritance",
    value: 650, rarity: "covert", chance: 48,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiNQ0OKheqdoLPGaAFicyOl-pK8xGH_nwUt1sGrSz9ivcHKQOAcjXMYkRu5Yuxe4lYCyZOq25VSM2oMT02yg2UxBSEgA",
  },
  {
    id: "ak-case-hardened", gun: "AK-47", name: "Case Hardened",
    value: 680, rarity: "classified", chance: 52,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiNK0P2nZKFpH_yaCW-Ej7sk5bE8Sn-2lEpz4zndzoyvdHuUPwFzWZYiE7EK4Bi4k9TlY-y24FbAy9USGSiZd5Q",
  },
  {
    id: "ak-slate", gun: "AK-47", name: "Slate",
    value: 105, rarity: "restricted", chance: 7,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiVI0POlPPNSMOKcCGKD0ud5vuBlcCW6khUz_W3Sytb4cCqTOFUpWJtzTOUD5hPsw9a0Yrnrs1SK3ooXzy6shilM5311o7FVYrIufmI",
  },
  {
    id: "awp-dragon-lore", gun: "AWP", name: "Dragon Lore",
    value: 3600, rarity: "covert", chance: 98,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk4veqYaF7IfysCnWRxuF4j-B-Xxa_nBovp3Pdwtj9cC_GaAd0DZdwQu9fuhS4kNy0NePntVTbjYpCyyT_3CgY5i9j_a9cBkcCWUKV",
  },
  {
    id: "awp-medusa", gun: "AWP", name: "Medusa",
    value: 2300, rarity: "covert", chance: 87,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk4veqfbdsH_GEHlicyOl-pK85TC23wk12tWSGnNr6JXqRPVUnA5J5RLIKshS-l4HuYbji7lfajdgU02yg2bOcOBD3",
  },
  {
    id: "awp-gungnir", gun: "AWP", name: "Gungnir",
    value: 3500, rarity: "covert", chance: 96,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf-jFk7uW-V6N4LvedB3WvzedxuPUnHnjnzUl0sWrdztitI3rDZgJzAsZ1QOFY4UPqldDgMO_l41HXit9AmTK-0H227dAsvQ",
  },
  {
    id: "awp-lightning", gun: "AWP", name: "Lightning Strike",
    value: 1100, rarity: "covert", chance: 65,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_C9k4_upYLBjKf6UMWaH0dF6ueZhW2frwU1_sW2EmNyvc32RZwMpCpcjQ-EJ4xbtmt3gYezk4wzb3tpAy3mrkGoXubsGIfVN",
  },
  {
    id: "awp-neo-noir", gun: "AWP", name: "Neo-Noir",
    value: 460, rarity: "covert", chance: 36,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6poL_6cB3WvzedxuPUnHirrxR4l423SyI39I3KXPwdxWZclQeNZ5EXskYfnNeyw71OMi9lNzDK-0H3r66pOTw",
  },
  {
    id: "awp-hyper-beast", gun: "AWP", name: "Hyper Beast",
    value: 390, rarity: "covert", chance: 34,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_jdk7uW-V6x0MPWBMWWVwP1ij-1gSCGn20pxtm_WzNuoeHKeaFAnCZUiTe5bt0HqxofmZOrm5Q2IjoMQzS_5iShXrnE8NzWs__c",
  },
  {
    id: "awp-worm-god", gun: "AWP", name: "Worm God",
    value: 72, rarity: "restricted", chance: 5,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwiYbf_DNk7uW-V7B6Kf6WMWuZxuZi_uRoGH3iw0wh4j7cnt6ucSqSZwUkCMB5TLIPsES_kNbuYeOwtgXai4NbjXKpZ4kj0o0",
  },
  {
    id: "m4a4-howl", gun: "M4A4", name: "Howl",
    value: 3300, rarity: "contraband", chance: 97,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afVSKP-EAm6extF6ueZhW2exwkl2tmTXwt39eCiUPQR2DMN4TOVetUK8xoLgM-K341eM2otDnC6okGoXufBz_TAB",
  },
  {
    id: "m4a4-the-emperor", gun: "M4A4", name: "The Emperor",
    value: 520, rarity: "covert", chance: 40,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiVI0P_6afBSJf2DC3Wf09F6ueZhW2exwBh_6m3dnt36InjDPQ4oXJt1TbJeshW_mtfjN-vrsgaKiokWy333kGoXuRj4z9Nd",
  },
  {
    id: "m4a4-desolate-space", gun: "M4A4", name: "Desolate Space",
    value: 270, rarity: "classified", chance: 16,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afBSJPWAAWuR1etJo_FoTCyMmRQguynLnNepJXPEaQJyDZJ0QOdbsxi7ktS0Y-Li4ADegthGn32ojCJJ7CxosfFCD_SyjfEkHg",
  },
  {
    id: "m4a4-neo-noir", gun: "M4A4", name: "Neo-Noir",
    value: 350, rarity: "covert", chance: 30,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwiFO0P_6afBSLvWcMWmfyPxJvOhuRz39wE1142vSztmvInvBOgV0W5R1FLYNuxW4wIbgNrmx4g2Kj4tMmCX93zQJsHgJr0dqFw",
  },
  {
    id: "m4a1s-printstream", gun: "M4A1-S", name: "Printstream",
    value: 710, rarity: "covert", chance: 51,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_OGMWrEwL9lj_F7Rienhgk1tjyIpYPwJiPTcAAoCpsiEO5ZsUbpm9C2Zuni4VHW3o5EzSX62HxP7Sg96-hWVqYi_6TJz1aW0nxrkGs",
  },
  {
    id: "m4a1s-blue-phosphor", gun: "M4A1-S", name: "Blue Phosphor",
    value: 1200, rarity: "classified", chance: 63,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_GeMWrEwL9lj-NlWiygmBIstgKJk4jxNWWeOg5xDJR2Q-5b5BGwxIDuP7uw4ALa3ohMz3n3iypLvyc55-pQUKct5OSJ2OKlF5Nn",
  },
  {
    id: "m4a1s-chanticos-fire", gun: "M4A1-S", name: "Chantico's Fire",
    value: 480, rarity: "covert", chance: 37,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_OGMWrEwL9lj_JmWiWnlBYioQKJk4jxNWXFZ1IgC5MiQuZeuhK4wIXnMuPhslCM2oMTxH75hnxK6Htjse4BVqd25OSJ2DU2Q_CD",
  },
  {
    id: "m4a1s-hyper-beast", gun: "M4A1-S", name: "Hyper Beast",
    value: 390, rarity: "covert", chance: 31,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8ypexwjFS4_ega6F_H_OGMWrEwL9JuPh5SjuMlxgmoCm6lob-KT-JbwF1WZEjR-YJskK9k9XiYePltAeNjYlAxSn5j34dvCZstb4LB6Ut-7qX0V8Xkv5_2A",
  },
  {
    id: "usp-kill-confirmed", gun: "USP-S", name: "Kill Confirmed",
    value: 550, rarity: "covert", chance: 41,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_uV_vO1WTCa9kxQ1vjiBpYPwJiPTcFB2Xpp5TO5cskG9lYCxZu_jsVCL3o4Xnij23ClO5ik9tegFA_It8qHJz1aWe-uc160",
  },
  {
    id: "usp-printstream", gun: "USP-S", name: "Printstream",
    value: 340, rarity: "covert", chance: 28,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLkjYbf7itX6vytbbZSI-WsG3SA_v5kue99XD2hkBwqjDGMnYftb3yUPFR0XsNyRrNc5kO5ltziMenr5lONj4kXyi2riywc7y9o5LtQAqQ7uvqAkScWnv4",
  },
  {
    id: "deagle-blaze", gun: "Desert Eagle", name: "Blaze",
    value: 1050, rarity: "restricted", chance: 60,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk7vORbqhsLfWAMWuZxuZi_uI_TX6wxxkjsGXXnImsJ37COlUoWcByEOMOtxa5kdXmNu3htVPZjN1bjXKpkHLRfQU",
  },
  {
    id: "deagle-code-red", gun: "Desert Eagle", name: "Code Red",
    value: 430, rarity: "covert", chance: 34,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL1m5fn8Sdk6OGRbKFsJ_yWMWaXxvxzo_JmXRa_nBovp3PRmNj4c3mTb1RxC5cjF-EItRnrlNzkYrnk5gaI3Y0UmyX52H9K7ixs_a9cBsGEcOCn",
  },
  {
    id: "glock-fade", gun: "Glock-18", name: "Fade",
    value: 1450, rarity: "restricted", chance: 72,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a7s2oaaBoH_yaCW-Ej-8u5bZvHnq1w0Vz62TUzNj4eCiVblMmXMAkROJeskLpkdXjMrzksVTAy9US8PY25So",
  },
  {
    id: "glock-vogue", gun: "Glock-18", name: "Vogue",
    value: 150, rarity: "classified", chance: 10,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1Y-s2pZKtuK8-WF2KTzuBiseJ9cCW6khUz_T-GyNavdCqRawN1CMFwTOcO5hO7loXiY-zmsQKPi44QzHj22ikcvy11o7FVfFOBmfY",
  },
  {
    id: "p250-sand-dune", gun: "P250", name: "Sand Dune",
    value: 15, rarity: "consumer", chance: 1,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwjFU0OGvZqBSLPmUBnPelesn5-RrSXDlwRhx5TjSwtmocCifPwQpDpshReBfsxPrk4DhNu3jshue1dy8VcXxuA",
  },
  {
    id: "p90-sand-spray", gun: "P90", name: "Sand Spray",
    value: 18, rarity: "consumer", chance: 1,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhx8bf7jJk_OK8ab1SM_GdClicyOl-pK88Sn3gxU91sGiAw9mreSqROgJyCsF5EOVf50S_x9SzP7iztlaLiYJF02yg2VFl2-bi",
  },
  {
    id: "mp9-slide", gun: "MP9", name: "Slide",
    value: 20, rarity: "consumer", chance: 2,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8js_f9Ttk_OKiabB5JeLAMWuZxuZi_rg6TXrhxk9y5WmGn9etdy3BblVxCMd4Re8LskWwwde1MOq35gfX34lbjXKpcIaNgDA",
  },
  {
    id: "mp7-anodized-navy", gun: "MP7", name: "Anodized Navy",
    value: 55, rarity: "mil-spec", chance: 4,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL8jsHf_Cxk4fO4cZthKfebGinIw-0v5-cxS33kwEh2tz-HyYugJC7FZwVyXJZ2FO4CtBa4xtPkN-nn-UWA3HYryggq",
  },
  {
    id: "glock-high-beam", gun: "Glock-18", name: "High Beam",
    value: 40, rarity: "industrial", chance: 3,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a7s24bbZ5KfecMWWc1OtJvOhuRz39zU5yt2vQntn9dC3Dbw8iDJQhF-IJ5xDqkdSxMr6251aMiI5BynqtiTQJsHhqpMNExQ",
  },
  {
    id: "karambit-marble-fade", gun: "Karambit", name: "Marble Fade",
    value: 2500, rarity: "knife", chance: 100,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1idwPx0vORWSSi3kCIrujqNjsGveH2RaVRxX5ohEe4Juhawm4fiM-ji4APf2YMXmSz_hyoduytv4uhWT-N7rfLHGBJ4",
  },
  {
    id: "butterfly-fade", gun: "Butterfly Knife", name: "Fade",
    value: 2700, rarity: "knife", chance: 100,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2avx-9ytd5lRi67gVNwsDvSwtqqc3iXZg4kCZYjReYLtRbum9XgYuvm5wbWjtgUzCn3iSsf8G81tFEeH9rw",
  },
  {
    id: "m9-tiger-tooth", gun: "M9 Bayonet", name: "Tiger Tooth",
    value: 1700, rarity: "knife", chance: 96,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWae_vp_t-R7cCahlBMgtgKJk4jxNWWTa1QhDMMmQOMJ5BPtkYHuM-KwsVTYjIoQy3n-iStL7yxj57wDB_cs5OSJ2H8uCzPz",
  },
  {
    id: "sport-vice", gun: "Sport Gloves", name: "Vice",
    value: 2100, rarity: "knife", chance: 99,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Tk5UvzWCL2kpn2-DFk_OKherB0H_KfG2Kv0ed4u95lRi67gVNx4T-Bw434IHyVb1QlAsd1FOUDthG4xNznMu3m4QXXg90Wzn_33C1I8G81tLaDi_rK",
  },
  {
    id: "sport-pandoras-box", gun: "Sport Gloves", name: "Pandora's Box",
    value: 2800, rarity: "knife", chance: 100,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Tk5UvzWCL2kpn2-DFk_OKherB0H-CGHHecxNF6ueZhW2exk01w4j7cmYn4eHPCbAMhApdwTOIN5BPsx9yyYu605FTeid0Uy3j3kGoXueKyz5wo",
  },
  {
    id: "driver-king-snake", gun: "Driver Gloves", name: "King Snake",
    value: 1600, rarity: "knife", chance: 98,
    image: "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5T441rsfhr9kYDl7h1I4_utY5t-LvGYC3SbyOBJp-lgWyyMmRQguynLz4r6Iy7EbFchApNyR-dbtEbuw4XkN7jq7gHdjtoQzi37hiwYvytvt_FCD_Ql24JgJg",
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
