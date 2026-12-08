export const rosters = [
  {
    name: "MAIN",
    label: "Основной состав",
    status: "MAIN ROSTER",
    players: [
      { nick: "eerrrr", role: "Player" },
      { nick: "marszak", role: "Player" },
      { nick: "Bonus_0", role: "Player" },
      { nick: "Katanafire", role: "Captain" },
      { nick: "dansik1", role: "Player" }
    ],
    substitutes: ["Whyallmute", "R3vennnnn44"]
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
  { team: "Academy", event: "EGX League", opponent: "DropDead", score: "3:0", result: "WIN", date: "04.12.2026", note: "Финал • Чемпионы", maps: "Ancient 13:5 · Dust2 16:12 · Anubis 13:6" },
  { team: "Main", event: "Heaven Cup", opponent: "MUNCIA TEAM", score: "13:4", result: "WIN", date: "05.12.2026", note: "Mirage", maps: "Mirage 13:4" },
  { team: "United", event: "EGX League", opponent: "DropDead", score: "0:2", result: "LOSS", date: "02.12.2026", note: "Полуфинал", maps: "Ancient 3:13 · Nuke 10:13" },
  { team: "United", event: "EGX League", opponent: "ONYX", score: "2:1", result: "WIN", date: "30.11.2026", note: "Серия до двух побед", maps: "Cache · Nuke · Mirage" },
  { team: "Academy", event: "NLK", opponent: "FGS", score: "2:0", result: "WIN", date: "—", note: "Официальный матч", maps: "Ancient 13:1 · Mirage ТП" },
  { team: "Academy", event: "NLK", opponent: "Veil", score: "0:2", result: "LOSS", date: "—", note: "Официальный матч", maps: "Серия 0:2" }
];

export const news = [
  { tag: "CHAMPIONS", date: "04.12.2026", title: "Vanguard Academy — чемпионы EGX League", body: "Академический состав завершил финал уверенной победой со счётом 3:0. Команда забирает титул EGX League Academy." },
  { tag: "ORGANIZATION", date: "08.12.2026", title: "Vanguard Esports продолжает развитие", body: "More Than A Team. Организация развивает соревновательное направление, академию и молодёжный состав." },
  { tag: "MATCH RESULT", date: "05.12.2026", title: "Уверенная победа Main в Heaven Cup", body: "Основной состав победил MUNCIA TEAM на Mirage со счётом 13:4." }
];

export const achievements = [
  { value: "01", label: "EGX League Academy Champions", detail: "December 2026" },
  { value: "04", label: "Competitive rosters", detail: "Main · Academy · Junior · United" },
  { value: "MTAT", label: "More Than A Team", detail: "Our identity" }
];

export const links = {
  telegram: "https://t.me/",
  discord: "https://discord.com/",
  email: "contact@vanguard-esports.ru"
};
