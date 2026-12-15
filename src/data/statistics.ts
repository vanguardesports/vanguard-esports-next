
/* =====================================================
   VANGUARD ESPORTS — CENTRAL STATISTICS DATABASE
   Version 1.0
   Official matches only
===================================================== */

export type TeamName = "Main" | "Academy" | "Junior" | "United";

export type MatchResult = "win" | "loss";

export type MapResult = {
  name: string;
  score: string;
  overtime?: boolean;
  technical?: boolean;
  played: boolean;
  note?: string;
};

export type PlayerMapStats = {
  nickname: string;
  kills?: number;
  deaths?: number;
  assists?: number;
  rating?: number;
};

export type Match = {
  id: string;
  team: TeamName;
  tournament: string;
  stage: string;
  opponent: string;
  date: string | null;
  format: string;
  result: MatchResult;
  score: string;
  maps: MapResult[];
  playerStats: PlayerMapStats[];
  notes?: string[];
};

export const teams: TeamName[] = [
  "Main",
  "Academy",
  "Junior",
  "United",
];

export const matches: Match[] = [
  // =================================================
  // ACADEMY
  // =================================================

  {
    id: "academy-nlk-fgs-r16",
    team: "Academy",
    tournament: "NLK League",
    stage: "Round of 16",
    opponent: "FGS Academy",
    date: null,
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [
      {
        name: "Ancient",
        score: "13:1",
        played: true,
      },
      {
        name: "Mirage",
        score: "13:0",
        played: false,
        technical: true,
        note: "Technical victory",
      },
    ],
    playerStats: [],
    notes: [
      "Mirage завершилась технической победой.",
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
    format: "BO3",
    result: "loss",
    score: "0:2",
    maps: [
      {
        name: "Nuke",
        score: "5:13",
        played: true,
      },
      {
        name: "Anubis",
        score: "8:13",
        played: true,
      },
    ],
    playerStats: [],
  },

  {
    id: "academy-egx-nex-qf",
    team: "Academy",
    tournament: "EGX League",
    stage: "Quarter-final",
    opponent: "Nex. Team",
    date: null,
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [],
    playerStats: [],
    notes: [
      "Техническая победа.",
      "Карты не проводились.",
    ],
  },

  {
    id: "academy-egx-nightspire-sf",
    team: "Academy",
    tournament: "EGX League",
    stage: "Semi-final",
    opponent: "NightSpire",
    date: null,
    format: "BO3",
    result: "win",
    score: "2:0",
    maps: [],
    playerStats: [],
    notes: [
      "Техническая победа.",
      "Карты не проводились.",
    ],
  },

  {
    id: "academy-egx-dropdead-final",
    team: "Academy",
    tournament: "EGX League",
    stage: "Grand Final",
    opponent: "DropDead",
    date: "2026-12-04",
    format: "BO5",
    result: "win",
    score: "3:0",
    maps: [
      {
        name: "Ancient",
        score: "13:5",
        played: true,
      },
      {
        name: "Dust2",
        score: "16:12",
        overtime: true,
        played: true,
      },
      {
        name: "Anubis",
        score: "13:6",
        played: true,
        note: "m1racle выступал вместо l1nex.",
      },
    ],
    playerStats: [
      {
        nickname: "rodyaipoteka",
        rating: 1.89,
      },
      {
        nickname: "LunarX",
        rating: 1.72,
      },
      {
        nickname: "QweeZ",
        rating: 1.48,
      },
      {
        nickname: "whyallmute",
        rating: 1.16,
      },
      {
        nickname: "l1nex",
        rating: 0.74,
      },
      {
        nickname: "LunarX",
        rating: 1.61,
      },
      {
        nickname: "whyallmute",
        kills: 30,
        deaths: 22,
        assists: 6,
        rating: 1.52,
      },
      {
        nickname: "l1nex",
        rating: 1.01,
      },
    ],
    notes: [
      "Vanguard Academy — чемпион EGX League.",
      "Статистика Ancient и Dust2 относится к соответствующим картам по порядку записей.",
      "На Anubis вместо l1nex выступал игрок, отображаемый на сайте как m1racle.",
    ],
  },

  // =================================================
  // UNITED
  // =================================================

  {
    id: "united-nlk-veil-r16",
    team: "United",
    tournament: "NLK League",
    stage: "Round of 16",
    opponent: "Veil Team",
    date: null,
    format: "BO3",
    result: "loss",
    score: "0:2",
    maps: [
      {
        name: "Cache",
        score: "7:13",
        played: true,
      },
      {
        name: "Anubis",
        score: "4:13",
        played: true,
      },
    ],
    playerStats: [],
  },

  {
    id: "united-egx-onyx-qf",
    team: "United",
    tournament: "EGX League",
    stage: "Quarter-final",
    opponent: "ONYX",
    date: null,
    format: "BO3",
    result: "win",
    score: "2:1",
    maps: [
      {
        name: "Cache",
        score: "13:8",
        played: true,
      },
      {
        name: "Nuke",
        score: "8:13",
        played: true,
      },
      {
        name: "Mirage",
        score: "13:5",
        played: true,
      },
    ],
    playerStats: [],
  },

  {
    id: "united-egx-dropdead-sf",
    team: "United",
    tournament: "EGX League",
    stage: "Semi-final",
    opponent: "DropDead",
    date: "2026-12-02",
    format: "BO3",
    result: "loss",
    score: "0:2",
    maps: [
      {
        name: "Ancient",
        score: "3:13",
        played: true,
      },
      {
        name: "Nuke",
        score: "10:13",
        played: true,
      },
    ],
    playerStats: [],
  },

  // =================================================
  // MAIN
  // =================================================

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
      {
        name: "Mirage",
        score: "13:4",
        played: true,
      },
    ],
    playerStats: [],
  },
];

// =====================================================
// DATABASE HELPERS
// =====================================================

export function getMatchesByTeam(team: TeamName): Match[] {
  return matches.filter((match) => match.team === team);
}

export function getMatchesByPlayer(nickname: string): Match[] {
  const normalized = nickname.toLowerCase();

  return matches.filter((match) =>
    match.playerStats.some(
      (stats) => stats.nickname.toLowerCase() === normalized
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

  return {
    matches: teamMatches.length,
    wins,
    losses,
    winRate:
      teamMatches.length > 0
        ? Math.round((wins / teamMatches.length) * 100)
        : 0,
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
