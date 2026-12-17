
export const rosters = [
  {
    name: "MAIN",
    label: "Основной состав",
    status: "MAIN ROSTER",
    players: [
      { nick: "marszak", role: "Player" },
      { nick: "Whyallmute", role: "Player" },
      { nick: "OLOVEIS", role: "Player" },
      { nick: "defo012", role: "Player" },
      { nick: "Bonus_0", role: "Player" }
    ],
    substitutes: ["dansik1", "l1nex"]
  },
  {
    name: "ACADEMY",
    label: "Академический состав",
    status: "DEVELOPMENT",
    players: [
      { nick: "l1nex", role: "Captain" },
      { nick: "rodyaipoteka", role: "Player" },
      { nick: "QweeZ", role: "Player" },
      { nick: "LunarX", role: "Player" },
      { nick: "ShArikS", role: "Player" }
    ],
    substitutes: []
  },
  {
    name: "JUNIOR",
    label: "Молодёжный состав",
    status: "DEVELOPMENT",
    players: [
      { nick: "Sirovim", role: "Player" },
      { nick: "Hhaakyyyuuu", role: "Player" },
      { nick: "Marcelinex00", role: "Player" },
      { nick: "dark3n", role: "Player" }
    ],
    substitutes: []
  },
  {
    name: "UNITED",
    label: "Состав United",
    status: "COMPETITIVE",
    players: [
      { nick: "Vanil4k", role: "Captain" },
      { nick: "hardp0wer", role: "Player" },
      { nick: "Hatr1", role: "Player" },
      { nick: "Bloodik", role: "Player" },
      { nick: "m1racle", role: "Player" }
    ],
    substitutes: ["Sos1ska", "todoroki"]
  }
];

export const matches = [
  {
    team: "Main",
    event: "INSTINCT - CLASH 2026",
    opponent: "X-Cyber Esports",
    score: "2:0",
    result: "WIN",
    date: "16.12.2026",
    note: "Playoffs / Group A / U2-2 · Полуфинал",
    maps: "Nuke 13:11 · Ancient 13:7"
  },
  {
    team: "Main",
    event: "INSTINCT - CLASH 2026",
    opponent: "AETHER",
    score: "2:0",
    result: "WIN",
    date: "15.12.2026",
    note: "Playoffs / Group A / U1-4 · Техническая победа",
    maps: "Техническое поражение соперника · Карты не сыграны"
  },
  {
    team: "Main",
    event: "INSTINCT - CLASH 2026",
    opponent: "Nevermore team",
    score: "2:0",
    result: "WIN",
    date: "13.12.2026",
    note: "Group Stage / Group B / L3-1",
    maps: "Mirage 13:6 · Anubis 13:9"
  },
  {
    team: "Main",
    event: "INSTINCT - CLASH 2026",
    opponent: "VIXEN",
    score: "2:0",
    result: "WIN",
    date: "11.12.2026",
    note: "Group Stage / Group B / L2-2",
    maps: "Mirage 13:8 · Ancient 13:8"
  },
  {
    team: "Main",
    event: "INSTINCT - CLASH 2026",
    opponent: "AXIS",
    score: "2:0",
    result: "WIN",
    date: "10.12.2026",
    note: "Group Stage / Group B / L1-2",
    maps: "Anubis 13:2 · Mirage ТП"
  },
  {
    team: "Main",
    event: "INSTINCT - CLASH 2026",
    opponent: "X-Cyber Esports",
    score: "0:1",
    result: "LOSS",
    date: "09.12.2026",
    note: "Group Stage / Group B / U1-4",
    maps: "Mirage 6:13"
  },
  {
    team: "Main",
    event: "Heaven Cup",
    opponent: "MGL Esports",
    score: "0:2",
    result: "LOSS",
    date: "—",
    note: "Lower Bracket",
    maps: "Mirage 11:13 · Anubis 3:13"
  },
  {
    team: "Main",
    event: "Heaven Cup",
    opponent: "TRIADA Esports",
    score: "0:2",
    result: "LOSS",
    date: "—",
    note: "Upper Bracket",
    maps: "Nuke 1:13 · Ancient 3:13"
  },
  {
    team: "Main",
    event: "Heaven Cup",
    opponent: "MUNCIA TEAM",
    score: "1:0",
    result: "WIN",
    date: "05.12.2026",
    note: "Round 1 · BO1",
    maps: "Mirage 13:4"
  },
  {
    team: "Academy",
    event: "EGX League",
    opponent: "DropDead",
    score: "3:0",
    result: "WIN",
    date: "04.12.2026",
    note: "Финал · Чемпионы",
    maps: "Ancient 13:5 · Dust2 16:12 · Anubis 13:6"
  },
  {
    team: "United",
    event: "EGX League",
    opponent: "DropDead",
    score: "0:2",
    result: "LOSS",
    date: "02.12.2026",
    note: "Полуфинал",
    maps: "Ancient 3:13 · Nuke 10:13"
  },
  {
    team: "United",
    event: "EGX League",
    opponent: "ONYX",
    score: "2:1",
    result: "WIN",
    date: "30.11.2026",
    note: "Серия до двух побед",
    maps: "Cache 13:8 · Nuke 8:13 · Mirage 13:5"
  },
  {
    team: "Academy",
    event: "NLK",
    opponent: "FGS",
    score: "2:0",
    result: "WIN",
    date: "—",
    note: "Официальный матч",
    maps: "Ancient 13:1 · Mirage ТП"
  },
  {
    team: "Academy",
    event: "NLK",
    opponent: "Veil",
    score: "0:2",
    result: "LOSS",
    date: "—",
    note: "Официальный матч",
    maps: "Серия 0:2"
  }
];

export const news = [
  {
    tag: "CHAMPIONS",
    date: "04.12.2026",
    title: "Vanguard Academy — чемпионы EGX League",
    body: "Академический состав завершил финал уверенной победой со счётом 3:0. Команда забирает титул EGX League Academy."
  },
  {
    tag: "ORGANIZATION",
    date: "08.12.2026",
    title: "Vanguard Esports продолжает развитие",
    body: "More Than A Team. Организация развивает соревновательное направление, академию и молодёжный состав."
  },
  {
    tag: "MATCH RESULT",
    date: "05.12.2026",
    title: "Уверенная победа Main в Heaven Cup",
    body: "Основной состав победил MUNCIA TEAM на Mirage со счётом 13:4."
  }
];

export const achievements = [
  {
    value: "01",
    label: "EGX League Academy Champions",
    detail: "December 2026"
  },
  {
    value: "04",
    label: "Competitive rosters",
    detail: "Main · Academy · Junior · United"
  },
  {
    value: "MTAT",
    label: "More Than A Team",
    detail: "Our identity"
  }
];

export const links = {
  telegram: "https://t.me/",
  discord: "https://discord.com/",
  email: "contact@vanguard-esports.ru"
};
