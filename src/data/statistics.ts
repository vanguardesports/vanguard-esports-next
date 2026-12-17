
/* =====================================================
   VANGUARD ESPORTS — CENTRAL STATISTICS DATABASE
   VERSION 6.0
   Official matches only
===================================================== */

export type TeamName = "Main" | "Academy" | "Junior" | "United";
export type MatchResult = "win" | "loss";

export type PlayerMapStats = {
  nickname: string;
  kills?: number;
  deaths?: number;
  assists?: number;
  rating?: number;
  adr?: number;
  kast?: number;
  swing?: number;
  headshotPercentage?: number;
  impact?: number;
};

export type MapResult = {
  name: string;
  score: string | null;
  overtime?: boolean;
  technical?: boolean;
  played: boolean;
  playerStats: PlayerMapStats[];
  note?: string;
};

export type Match = {
  id: string;
  team: TeamName;
  tournament: string;
  stage: string;
  opponent: string;
  date: string | null;
  format: string | null;
  result: MatchResult;
  score: string;
  maps: MapResult[];
  notes?: string[];
};

export type TeamMapAnalytics = {
  name: string;
  played: number;
  wins: number;
  losses: number;
  winRate: number;
  roundsFor: number;
  roundsAgainst: number;
};

export type TeamTournamentAnalytics = {
  name: string;
  matches: number;
  wins: number;
  losses: number;
  winRate: number;
};

export type TeamFormEntry = {
  matchId: string;
  opponent: string;
  tournament: string;
  date: string;
  result: MatchResult;
  score: string;
};

/* =====================================================
   TEAMS
===================================================== */

export const teams: TeamName[] = [
  "Main",
  "Academy",
  "Junior",
  "United",
];

/* =====================================================
   OFFICIAL MATCH DATABASE
===================================================== */

export const matches: Match[] = [
  /* =====================================================
     ACADEMY — NLK LEAGUE
  ===================================================== */

  {
    id: "academy-nlk-fgs-r16",
    team: "Academy",
    tournament: "NLK League",
    stage: "Round of 16",
    opponent: "FGS Academy",
    date: null,
    format: null,
    result: "win",
    score: "2:0",
    maps: [
      {
        name: "Ancient",
        score: "13:1",
        played: true,
        playerStats: [],
      },
      {
        name: "Mirage",
        score: null,
        played: false,
        technical: true,
        playerStats: [],
        note: "Technical victory. Map score unavailable.",
      },
    ],
    notes: [
      "Техническая победа на Mirage.",
      "Техническая карта не учитывается в индивидуальной статистике.",
    ],
  },

  {
    id: "academy-nlk-veil-qf",
    team: "Academy",
    tournament: "NLK League",
    stage: "Quarter-final",
    opponent: "Veil Team",
    date: null,
    format: null,
    result: "loss",
    score: "0:2",
    maps: [
      { name: "Nuke", score: "5:13", played: true, playerStats: [] },
      { name: "Anubis", score: "8:13", played: true, playerStats: [] },
    ],
  },

  /* =====================================================
     ACADEMY — EGX LEAGUE
  ===================================================== */

  {
    id: "academy-egx-nex-qf",
    team: "Academy",
    tournament: "EGX League",
    stage: "Quarter-final",
    opponent: "Nex. Team",
    date: null,
    format: null,
    result: "win",
    score: "2:0",
    maps: [],
    notes: ["Technical victory.", "Карты не проводились."],
  },

  {
    id: "academy-egx-nightspire-sf",
    team: "Academy",
    tournament: "EGX League",
    stage: "Semi-final",
    opponent: "NightSpire",
    date: null,
    format: null,
    result: "win",
    score: "2:0",
    maps: [],
    notes: ["Technical victory.", "Карты не проводились."],
  },

  {
    id: "academy-egx-dropdead-final",
    team: "Academy",
    tournament: "EGX League",
    stage: "Grand Final",
    opponent: "DropDead",
    date: "2026-12-04",
    format: null,
    result: "win",
    score: "3:0",
    maps: [
      {
        name: "Ancient",
        score: "13:5",
        played: true,
        playerStats: [
          { nickname: "rodyaipoteka", rating: 1.89 },
          { nickname: "LunarX", rating: 1.72 },
          { nickname: "QweeZ", rating: 1.48 },
          { nickname: "whyallmute", rating: 1.16 },
          { nickname: "l1nex", rating: 0.74 },
        ],
      },
      {
        name: "Dust2",
        score: "16:12",
        overtime: true,
        played: true,
        playerStats: [
          { nickname: "LunarX", rating: 1.61 },
          {
            nickname: "whyallmute",
            kills: 30,
            deaths: 22,
            assists: 6,
            rating: 1.52,
          },
          { nickname: "l1nex", rating: 1.01 },
        ],
      },
      {
        name: "Anubis",
        score: "13:6",
        played: true,
        playerStats: [],
        note: "m1racle выступал вместо l1nex.",
      },
    ],
    notes: [
      "Vanguard Academy — чемпион EGX League.",
      "На Anubis вместо l1nex выступал m1racle.",
      "Индивидуальные показатели Anubis пока не внесены.",
      "Отсутствующие показатели не считаются нулевыми.",
    ],
  },

  /* =====================================================
     UNITED — NLK LEAGUE
  ===================================================== */

  {
    id: "united-nlk-veil-r16",
    team: "United",
    tournament: "NLK League",
    stage: "Round of 16",
    opponent: "Veil Team",
    date: null,
    format: null,
    result: "loss",
    score: "0:2",
    maps: [
      { name: "Cache", score: "7:13", played: true, playerStats: [] },
      { name: "Anubis", score: "4:13", played: true, playerStats: [] },
    ],
  },

  /* =====================================================
     UNITED — EGX LEAGUE
  ===================================================== */

  {
    id: "united-egx-onyx-qf",
    team: "United",
    tournament: "EGX League",
    stage: "Quarter-final",
    opponent: "ONYX",
    date: null,
    format: null,
    result: "win",
    score: "2:1",
    maps: [
      { name: "Cache", score: "13:8", played: true, playerStats: [] },
      { name: "Nuke", score: "8:13", played: true, playerStats: [] },
      { name: "Mirage", score: "13:5", played: true, playerStats: [] },
    ],
  },

  {
    id: "united-egx-dropdead-sf",
    team: "United",
    tournament: "EGX League",
    stage: "Semi-final",
    opponent: "DropDead",
    date: "2026-12-02",
    format: null,
    result: "loss",
    score: "0:2",
    maps: [
      { name: "Ancient", score: "3:13", played: true, playerStats: [] },
      { name: "Nuke", score: "10:13", played: true, playerStats: [] },
    ],
  },

  /* =====================================================
     MAIN — HEAVEN CUP: ASCENSION
  ===================================================== */

  {
    id: "main-heaven-muncia-r1",
    team: "Main",
    tournament: "Heaven Cup Ascension",
    stage: "Round 1",
    opponent: "MUNCIA TEAM",
    date: "2026-12-05",
    format: "BO1",
    result: "win",
    score: "1:0",
    maps: [
      { name: "Mirage", score: "13:4", played: true, playerStats: [] },
    ],
  },

  {
    id: "main-heaven-triada-r2",
    team: "Main",
    tournament: "Heaven Cup Ascension",
    stage: "Round 2 — Upper Bracket",
    opponent: "TRIADA Esports",
    date: null,
    format: null,
    result: "loss",
    score: "0:2",
    maps: [
      {
        name: "Nuke",
        score: "1:13",
        played: true,
        playerStats: [
          { nickname: "defo012", kills: 13, deaths: 13, assists: 0, adr: 101, swing: 6.19, headshotPercentage: 69.2, rating: 1.32 },
          { nickname: "marszak", kills: 6, deaths: 12, assists: 6, adr: 62, swing: -4.24, headshotPercentage: 0, rating: 0.63 },
          { nickname: "Bonus_0", kills: 4, deaths: 13, assists: 0, adr: 51, swing: -7.76, headshotPercentage: 0, rating: 0.39 },
          { nickname: "Whyallmute", kills: 3, deaths: 13, assists: 2, adr: 33, swing: -5.71, headshotPercentage: 66.7, rating: 0.37 },
          { nickname: "OLOVEIS", kills: 4, deaths: 14, assists: 0, adr: 41, swing: -7.22, headshotPercentage: 50, rating: 0.36 },
        ],
      },
      {
        name: "Ancient",
        score: "3:13",
        played: true,
        playerStats: [
          { nickname: "OLOVEIS", kills: 10, deaths: 14, assists: 2, adr: 66, swing: 13.63, headshotPercentage: 30, rating: 1.50 },
          { nickname: "Bonus_0", kills: 6, deaths: 15, assists: 2, adr: 52, swing: 4.09, headshotPercentage: 16.7, rating: 1.13 },
          { nickname: "marszak", kills: 7, deaths: 16, assists: 5, adr: 59, swing: -4.25, headshotPercentage: 57.1, rating: 0.62 },
          { nickname: "Whyallmute", kills: 6, deaths: 13, assists: 1, adr: 55, swing: 3.25, headshotPercentage: 50, rating: 0.54 },
          { nickname: "defo012", kills: 5, deaths: 16, assists: 2, adr: 34, swing: -11.16, headshotPercentage: 60, rating: 0.23 },
        ],
      },
      {
        name: "Anubis",
        score: null,
        played: false,
        playerStats: [],
        note: "Десайдер. Карта не проводилась.",
      },
    ],
    notes: [
      "Поражение Vanguard Esports со счётом 0:2.",
      "Nuke — пик TRIADA Esports.",
      "Ancient — пик Vanguard Esports.",
      "Anubis — несыгранный десайдер.",
    ],
  },

  {
    id: "main-heaven-mgl-lb-r2",
    team: "Main",
    tournament: "Heaven Cup Ascension",
    stage: "Round 2 — Lower Bracket",
    opponent: "MGL Esports",
    date: null,
    format: null,
    result: "loss",
    score: "0:2",
    maps: [
      {
        name: "Mirage",
        score: "11:13",
        played: true,
        playerStats: [
          { nickname: "Bonus_0", kills: 21, deaths: 16, assists: 4, adr: 87, swing: 4.64, headshotPercentage: 42.9, rating: 1.30 },
          { nickname: "OLOVEIS", kills: 21, deaths: 13, assists: 4, adr: 80, swing: 2.62, headshotPercentage: 52.4, rating: 1.27 },
          { nickname: "Whyallmute", kills: 16, deaths: 16, assists: 10, adr: 85, swing: -0.46, headshotPercentage: 43.8, rating: 1.00 },
          { nickname: "marszak", kills: 14, deaths: 17, assists: 3, adr: 61, swing: -0.12, headshotPercentage: 42.9, rating: 0.85 },
          { nickname: "defo012", kills: 13, deaths: 17, assists: 8, adr: 67, swing: -3.49, headshotPercentage: 38.5, rating: 0.82 },
        ],
      },
      {
        name: "Anubis",
        score: "3:13",
        played: true,
        playerStats: [
          { nickname: "Bonus_0", kills: 12, deaths: 14, assists: 2, adr: 82, swing: 0.20, headshotPercentage: 41.7, rating: 1.08 },
          { nickname: "OLOVEIS", kills: 10, deaths: 15, assists: 4, adr: 94, swing: -1.23, headshotPercentage: 70, rating: 0.86 },
          { nickname: "Whyallmute", kills: 10, deaths: 16, assists: 2, adr: 72, swing: 0.34, headshotPercentage: 60, rating: 0.76 },
          { nickname: "marszak", kills: 8, deaths: 12, assists: 0, adr: 40, swing: -2.13, headshotPercentage: 12.5, rating: 0.67 },
          { nickname: "defo012", kills: 3, deaths: 16, assists: 5, adr: 50, swing: -10.28, headshotPercentage: 100, rating: 0.30 },
        ],
      },
      {
        name: "Dust2",
        score: null,
        played: false,
        playerStats: [],
        note: "Десайдер. Карта не проводилась.",
      },
    ],
    notes: [
      "Поражение Vanguard Esports со счётом 0:2.",
      "Mirage — пик MGL Esports.",
      "Anubis — пик Vanguard Esports.",
      "Dust2 — несыгранный десайдер.",
      "Последний матч Vanguard Esports на Heaven Cup: ASCENSION.",
    ],
  },

  /* =====================================================
     MAIN — INSTINCT - CLASH 2026
     GROUP STAGE / GROUP B / U1-4
  ===================================================== */

  {
    id: "main-instinct-xcyber-u1-4",
    team: "Main",
    tournament: "INSTINCT - CLASH 2026",
    stage: "Group Stage / Group B / U1-4",
    opponent: "X-Cyber Esports",
    date: "2026-12-09",
    format: "BO1",
    result: "loss",
    score: "0:1",
    maps: [
      {
        name: "Mirage",
        score: "6:13",
        played: true,
        playerStats: [
          { nickname: "marszak", kills: 17, deaths: 15, assists: 3, adr: 89, swing: 7.25, headshotPercentage: 47.1, rating: 1.32 },
          { nickname: "OLOVEIS", kills: 11, deaths: 15, assists: 4, adr: 79, swing: -1.01, headshotPercentage: 27.3, rating: 0.88 },
          { nickname: "Whyallmute", kills: 11, deaths: 15, assists: 1, adr: 58, swing: -6.72, headshotPercentage: 36.4, rating: 0.71 },
          { nickname: "l1nex", kills: 8, deaths: 16, assists: 3, adr: 51, swing: -7.09, headshotPercentage: 25, rating: 0.56 },
          { nickname: "Bonus_0", kills: 6, deaths: 17, assists: 6, adr: 63, swing: -5.25, headshotPercentage: 33.3, rating: 0.52 },
        ],
        note: "l1nex выступал в качестве замены.",
      },
    ],
    notes: [
      "Vanguard Esports проиграла X-Cyber Esports со счётом 0:1.",
      "Матч BO1.",
      "l1nex выступал в качестве замены.",
    ],
  },

  /* =====================================================
     MAIN — INSTINCT - CLASH 2026
     GROUP STAGE / GROUP B / L1-2
  ===================================================== */

  {
    id: "main-instinct-axis-l1-2",
    team: "Main",
    tournament: "INSTINCT - CLASH 2026",
    stage: "Group Stage / Group B / L1-2",
    opponent: "AXIS",
    date: "2026-12-10",
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [
      {
        name: "Anubis",
        score: "13:2",
        played: true,
        playerStats: [
          { nickname: "marszak", kills: 16, deaths: 8, assists: 4, adr: 101, headshotPercentage: 50, rating: 1.76 },
          { nickname: "OLOVEIS", kills: 15, deaths: 8, assists: 6, adr: 111, headshotPercentage: 46.7, rating: 1.72 },
          { nickname: "defo012", kills: 14, deaths: 8, assists: 3, adr: 98, headshotPercentage: 42.9, rating: 1.54 },
          { nickname: "dansik1", kills: 11, deaths: 9, assists: 3, adr: 82, headshotPercentage: 63.6, rating: 1.20 },
          { nickname: "l1nex", kills: 10, deaths: 9, assists: 3, adr: 62, headshotPercentage: 50, rating: 0.97 },
        ],
        note: "Swing не указан в исходной статистике.",
      },
      {
        name: "Mirage",
        score: null,
        played: false,
        technical: true,
        playerStats: [],
        note: "Техническое поражение AXIS. Карта засчитана в пользу Vanguard.",
      },
      {
        name: "Ancient",
        score: null,
        played: false,
        playerStats: [],
        note: "Десайдер. Карта не проводилась.",
      },
    ],
    notes: [
      "Победа Vanguard Esports со счётом 2:0.",
      "Anubis — пик AXIS.",
      "Mirage — пик VAN; техническое поражение AXIS.",
      "Ancient — несыгранный десайдер.",
      "dansik1 и l1nex выступали в качестве замен.",
      "Swing по Anubis не указан.",
    ],
  },

  /* =====================================================
     MAIN — INSTINCT - CLASH 2026
     GROUP STAGE / GROUP B / L2-2
  ===================================================== */

  {
    id: "main-instinct-vixen-l2-2",
    team: "Main",
    tournament: "INSTINCT - CLASH 2026",
    stage: "Group Stage / Group B / L2-2",
    opponent: "VIXEN",
    date: "2026-12-11",
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [
      {
        name: "Mirage",
        score: "13:8",
        played: true,
        playerStats: [
          { nickname: "defo012", kills: 23, deaths: 14, assists: 7, adr: 126, swing: 6.46, headshotPercentage: 60.9, rating: 1.71 },
          { nickname: "OLOVEIS", kills: 16, deaths: 9, assists: 8, adr: 78, swing: 5.23, headshotPercentage: 50, rating: 1.43 },
          { nickname: "Whyallmute", kills: 16, deaths: 11, assists: 5, adr: 73, swing: 0.58, headshotPercentage: 50, rating: 1.11 },
          { nickname: "marszak", kills: 16, deaths: 13, assists: 4, adr: 67, swing: 1.26, headshotPercentage: 25, rating: 1.10 },
          { nickname: "Bonus_0", kills: 14, deaths: 15, assists: 8, adr: 77, swing: -4.92, headshotPercentage: 57.1, rating: 0.80 },
        ],
        note: "Пик VAN.",
      },
      {
        name: "Ancient",
        score: "13:8",
        played: true,
        playerStats: [
          { nickname: "OLOVEIS", kills: 24, deaths: 9, assists: 6, adr: 118, swing: 6.43, headshotPercentage: 41.7, rating: 1.94 },
          { nickname: "Whyallmute", kills: 22, deaths: 12, assists: 7, adr: 104, swing: 6.94, headshotPercentage: 59.1, rating: 1.65 },
          { nickname: "Bonus_0", kills: 19, deaths: 14, assists: 7, adr: 92, swing: 4.16, headshotPercentage: 47.4, rating: 1.33 },
          { nickname: "marszak", kills: 13, deaths: 13, assists: 4, adr: 85, swing: 0.93, headshotPercentage: 69.2, rating: 0.97 },
          { nickname: "defo012", kills: 8, deaths: 16, assists: 5, adr: 46, swing: -7.54, headshotPercentage: 25, rating: 0.55 },
        ],
        note: "Пик SQUAD.",
      },
    ],
    notes: [
      "Победа Vanguard Esports со счётом 2:0.",
      "Mirage — пик VAN.",
      "Ancient — пик SQUAD.",
    ],
  },

  /* =====================================================
     MAIN — INSTINCT - CLASH 2026
     GROUP STAGE / GROUP B / L3-1
  ===================================================== */

  {
    id: "main-instinct-nevermore-l3-1",
    team: "Main",
    tournament: "INSTINCT - CLASH 2026",
    stage: "Group Stage / Group B / L3-1",
    opponent: "Nevermore team",
    date: "2026-12-13",
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [
      {
        name: "Mirage",
        score: "13:6",
        played: true,
        playerStats: [
          { nickname: "OLOVEIS", kills: 21, deaths: 10, assists: 4, adr: 122, swing: 8.55, headshotPercentage: 61.9, rating: 1.80 },
          { nickname: "Bonus_0", kills: 19, deaths: 12, assists: 6, adr: 110, swing: 6.28, headshotPercentage: 57.9, rating: 1.69 },
          { nickname: "marszak", kills: 14, deaths: 13, assists: 5, adr: 82, swing: 3.24, headshotPercentage: 42.9, rating: 1.07 },
          { nickname: "Whyallmute", kills: 13, deaths: 12, assists: 4, adr: 77, swing: -3.22, headshotPercentage: 61.5, rating: 0.91 },
          { nickname: "dansik1", kills: 8, deaths: 11, assists: 3, adr: 40, swing: 0.48, headshotPercentage: 0, rating: 0.83 },
        ],
        note: "В исходных данных счёт указан со стороны Nevermore: 6:13. В базе приведён к стороне Vanguard: 13:6. Пик VAN.",
      },
      {
        name: "Anubis",
        score: "13:9",
        played: true,
        playerStats: [
          { nickname: "marszak", kills: 25, deaths: 16, assists: 10, adr: 119, swing: 6.72, headshotPercentage: 56, rating: 1.66 },
          { nickname: "Bonus_0", kills: 24, deaths: 16, assists: 3, adr: 103, swing: 1.80, headshotPercentage: 33.3, rating: 1.50 },
          { nickname: "OLOVEIS", kills: 22, deaths: 13, assists: 4, adr: 93, swing: -1.19, headshotPercentage: 40.9, rating: 1.44 },
          { nickname: "Whyallmute", kills: 13, deaths: 13, assists: 8, adr: 71, swing: 0.85, headshotPercentage: 46.2, rating: 0.95 },
          { nickname: "dansik1", kills: 10, deaths: 15, assists: 6, adr: 55, swing: -3.48, headshotPercentage: 40, rating: 0.72 },
        ],
        note: "В исходных данных счёт указан со стороны Nevermore: 9:13. В базе приведён к стороне Vanguard: 13:9. Пик NEVERMORE.",
      },
    ],
    notes: [
      "Победа Vanguard Esports со счётом 2:0.",
      "Mirage — пик VAN.",
      "Anubis — пик NEVERMORE.",
    ],
  },

  /* =====================================================
     MAIN — INSTINCT - CLASH 2026
     PLAYOFFS / GROUP A / U1-4
  ===================================================== */

  {
    id: "main-instinct-aether-playoffs-u1-4",
    team: "Main",
    tournament: "INSTINCT - CLASH 2026",
    stage: "Playoffs / Group A / U1-4",
    opponent: "AETHER",
    date: "2026-12-15",
    format: null,
    result: "win",
    score: "2:0",
    maps: [],
    notes: [
      "Technical victory. AETHER received a technical defeat.",
      "Карты не проводились.",
      "Индивидуальная статистика отсутствует.",
    ],
  },

  /* =====================================================
     MAIN — INSTINCT - CLASH 2026
     PLAYOFFS / GROUP A / U2-2
  ===================================================== */

  {
    id: "main-instinct-xcyber-playoffs-u2-2",
    team: "Main",
    tournament: "INSTINCT - CLASH 2026",
    stage: "Playoffs / Group A / U2-2",
    opponent: "X-Cyber Esports",
    date: "2026-12-16",
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [
      {
        name: "Nuke",
        score: "13:11",
        played: true,
        playerStats: [
          {
            nickname: "marszak",
            kills: 27,
            deaths: 18,
            assists: 1,
            adr: 103,
            swing: 6.72,
            headshotPercentage: 37,
            rating: 1.60,
          },
          {
            nickname: "OLOVEIS",
            kills: 19,
            deaths: 14,
            assists: 6,
            adr: 95,
            swing: 5.99,
            headshotPercentage: 47.4,
            rating: 1.39,
          },
          {
            nickname: "Bonus_0",
            kills: 14,
            deaths: 18,
            assists: 7,
            adr: 71,
            swing: -2.73,
            headshotPercentage: 50,
            rating: 0.79,
          },
          {
            nickname: "defo012",
            kills: 12,
            deaths: 16,
            assists: 2,
            adr: 41,
            swing: -1.33,
            headshotPercentage: 58.3,
            rating: 0.75,
          },
          {
            nickname: "Whyallmute",
            kills: 11,
            deaths: 19,
            assists: 8,
            adr: 70,
            swing: -1.34,
            headshotPercentage: 63.6,
            rating: 0.74,
          },
        ],
        note: "Пик X-Cyber Esports. Счёт приведён к стороне Vanguard.",
      },
      {
        name: "Ancient",
        score: "13:7",
        played: true,
        playerStats: [
          {
            nickname: "marszak",
            kills: 24,
            deaths: 11,
            assists: 5,
            adr: 104,
            swing: 13.71,
            headshotPercentage: 41.7,
            rating: 1.96,
          },
          {
            nickname: "OLOVEIS",
            kills: 17,
            deaths: 15,
            assists: 7,
            adr: 99,
            swing: 10.53,
            headshotPercentage: 41.2,
            rating: 1.44,
          },
          {
            nickname: "Whyallmute",
            kills: 15,
            deaths: 15,
            assists: 6,
            adr: 85,
            swing: -0.19,
            headshotPercentage: 60,
            rating: 1.00,
          },
          {
            nickname: "defo012",
            kills: 15,
            deaths: 15,
            assists: 2,
            adr: 64,
            swing: -1.84,
            headshotPercentage: 73.3,
            rating: 0.94,
          },
          {
            nickname: "Bonus_0",
            kills: 8,
            deaths: 16,
            assists: 6,
            adr: 68,
            swing: -1.94,
            headshotPercentage: 62.5,
            rating: 0.69,
          },
        ],
        note: "Пик Vanguard Esports.",
      },
      {
        name: "Mirage",
        score: null,
        played: false,
        playerStats: [],
        note: "Десайдер. Карта не проводилась.",
      },
    ],
    notes: [
      "Победа Vanguard Esports со счётом 2:0.",
      "Nuke — пик X-Cyber Esports.",
      "Ancient — пик Vanguard Esports.",
      "Mirage — несыгранный десайдер.",
      "Match MVP — marszak: Rating 1.76, 51/29 K/D, ADR 103.1.",
    ],
  },
];

/* =====================================================
   BASIC DATABASE HELPERS
===================================================== */

export function getMatchesByTeam(team: TeamName): Match[] {
  return matches.filter((match) => match.team === team);
}

export function getMatchesByPlayer(nickname: string): Match[] {
  const normalized = nickname.toLowerCase();

  return matches.filter((match) =>
    match.maps.some((map) =>
      map.playerStats.some(
        (stats) => stats.nickname.toLowerCase() === normalized
      )
    )
  );
}

export function getPlayerMapStats(nickname: string) {
  const normalized = nickname.toLowerCase();

  return matches.flatMap((match) =>
    match.maps.flatMap((map) =>
      map.playerStats
        .filter(
          (stats) => stats.nickname.toLowerCase() === normalized
        )
        .map((stats) => ({
          match,
          map,
          stats,
        }))
    )
  );
}

export function getTeamSummary(team: TeamName) {
  const teamMatches = getMatchesByTeam(team);

  const wins = teamMatches.filter(
    (match) => match.result === "win"
  ).length;

  const losses = teamMatches.filter(
    (match) => match.result === "loss"
  ).length;

  const total = wins + losses;

  return {
    matches: total,
    wins,
    losses,
    winRate: total > 0 ? Math.round((wins / total) * 100) : 0,
  };
}

export function getPlayedMaps(match: Match): MapResult[] {
  return match.maps.filter(
    (map) => map.played && !map.technical
  );
}

export function getAllTournaments(): string[] {
  return [...new Set(matches.map((match) => match.tournament))];
}

export function getMatchesByTournament(tournament: string): Match[] {
  return matches.filter(
    (match) => match.tournament === tournament
  );
}

export function getMatchById(id: string): Match | undefined {
  return matches.find((match) => match.id === id);
}

/* =====================================================
   TEAM MAP ANALYTICS
===================================================== */

export function getTeamMapAnalytics(
  team: TeamName
): TeamMapAnalytics[] {
  const mapStats: Record<
    string,
    {
      played: number;
      wins: number;
      losses: number;
      roundsFor: number;
      roundsAgainst: number;
    }
  > = {};

  getMatchesByTeam(team).forEach((match) => {
    getPlayedMaps(match).forEach((map) => {
      if (!map.score) return;

      const [teamScore, opponentScore] = map.score
        .split(":")
        .map(Number);

      if (
        !Number.isFinite(teamScore) ||
        !Number.isFinite(opponentScore)
      ) {
        return;
      }

      if (!mapStats[map.name]) {
        mapStats[map.name] = {
          played: 0,
          wins: 0,
          losses: 0,
          roundsFor: 0,
          roundsAgainst: 0,
        };
      }

      const stats = mapStats[map.name];

      stats.played += 1;
      stats.roundsFor += teamScore;
      stats.roundsAgainst += opponentScore;

      if (teamScore > opponentScore) {
        stats.wins += 1;
      } else if (teamScore < opponentScore) {
        stats.losses += 1;
      }
    });
  });

  return Object.entries(mapStats)
    .map(([name, stats]) => ({
      name,
      ...stats,
      winRate:
        stats.played > 0
          ? Math.round((stats.wins / stats.played) * 100)
          : 0,
    }))
    .sort((a, b) => b.played - a.played);
}

/* =====================================================
   TEAM FORM
===================================================== */

export function getTeamForm(
  team: TeamName,
  limit = 5
): TeamFormEntry[] {
  return getMatchesByTeam(team)
    .filter((match) => match.date !== null)
    .sort((a, b) =>
      (b.date ?? "").localeCompare(a.date ?? "")
    )
    .slice(0, limit)
    .map((match) => ({
      matchId: match.id,
      opponent: match.opponent,
      tournament: match.tournament,
      date: match.date as string,
      result: match.result,
      score: match.score,
    }));
}

/* =====================================================
   TEAM TOURNAMENT ANALYTICS
===================================================== */

export function getTeamTournamentAnalytics(
  team: TeamName
): TeamTournamentAnalytics[] {
  const teamMatches = getMatchesByTeam(team);

  const tournamentNames = [
    ...new Set(teamMatches.map((match) => match.tournament)),
  ];

  return tournamentNames.map((name) => {
    const tournamentMatches = teamMatches.filter(
      (match) => match.tournament === name
    );

    const wins = tournamentMatches.filter(
      (match) => match.result === "win"
    ).length;

    const losses = tournamentMatches.filter(
      (match) => match.result === "loss"
    ).length;

    const total = wins + losses;

    return {
      name,
      matches: total,
      wins,
      losses,
      winRate:
        total > 0 ? Math.round((wins / total) * 100) : 0,
    };
  });
}

/* =====================================================
   COMPLETE TEAM ANALYTICS
===================================================== */

export function getTeamAnalytics(team: TeamName) {
  const summary = getTeamSummary(team);
  const mapStats = getTeamMapAnalytics(team);
  const form = getTeamForm(team);
  const tournaments = getTeamTournamentAnalytics(team);

  const totalRoundsFor = mapStats.reduce(
    (total, map) => total + map.roundsFor,
    0
  );

  const totalRoundsAgainst = mapStats.reduce(
    (total, map) => total + map.roundsAgainst,
    0
  );

  return {
    summary,
    mapStats,
    form,
    tournaments,
    totalRoundsFor,
    totalRoundsAgainst,
    playedMaps: mapStats.reduce(
      (total, map) => total + map.played,
      0
    ),
    mapWins: mapStats.reduce(
      (total, map) => total + map.wins,
      0
    ),
    mapLosses: mapStats.reduce(
      (total, map) => total + map.losses,
      0
    ),
  };
}
