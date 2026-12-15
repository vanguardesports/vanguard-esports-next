
/* =====================================================
   VANGUARD ESPORTS — CENTRAL STATISTICS DATABASE
   VERSION 2.0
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

  // ===================================================
  // ACADEMY — NLK LEAGUE
  // ===================================================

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

  // ===================================================
  // ACADEMY — NLK LEAGUE
  // ===================================================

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
      {
        name: "Nuke",
        score: "5:13",
        played: true,
        playerStats: [],
      },
      {
        name: "Anubis",
        score: "8:13",
        played: true,
        playerStats: [],
      },
    ],
  },

  // ===================================================
  // ACADEMY — EGX LEAGUE
  // ===================================================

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
    notes: [
      "Technical victory.",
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
    format: null,
    result: "win",
    score: "2:0",
    maps: [],
    notes: [
      "Technical victory.",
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

  // ===================================================
  // UNITED — NLK LEAGUE
  // ===================================================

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
      {
        name: "Cache",
        score: "7:13",
        played: true,
        playerStats: [],
      },
      {
        name: "Anubis",
        score: "4:13",
        played: true,
        playerStats: [],
      },
    ],
  },

  // ===================================================
  // UNITED — EGX LEAGUE
  // ===================================================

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
      {
        name: "Cache",
        score: "13:8",
        played: true,
        playerStats: [],
      },
      {
        name: "Nuke",
        score: "8:13",
        played: true,
        playerStats: [],
      },
      {
        name: "Mirage",
        score: "13:5",
        played: true,
        playerStats: [],
      },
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
      {
        name: "Ancient",
        score: "3:13",
        played: true,
        playerStats: [],
      },
      {
        name: "Nuke",
        score: "10:13",
        played: true,
        playerStats: [],
      },
    ],
  },

  // ===================================================
  // MAIN — HEAVEN CUP ASCENSION
  // ===================================================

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
        playerStats: [],
      },
    ],
  },
];

/* =====================================================
   DATABASE HELPERS
===================================================== */

// Матчи конкретной команды.

export function getMatchesByTeam(team: TeamName): Match[] {
  return matches.filter((match) => match.team === team);
}

// Все матчи, в которых у игрока есть записанные показатели.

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

// Индивидуальная статистика игрока по сыгранным картам.

export function getPlayerMapStats(
  nickname: string
): {
  match: Match;
  map: MapResult;
  stats: PlayerMapStats;
}[] {
  const normalized = nickname.toLowerCase();

  return matches.flatMap((match) =>
    match.maps.flatMap((map) =>
      map.playerStats
        .filter(
          (stats) =>
            stats.nickname.toLowerCase() === normalized
        )
        .map((stats) => ({
          match,
          map,
          stats,
        }))
    )
  );
}

// Сводка команды.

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

// Только реально сыгранные карты.

export function getPlayedMaps(match: Match): MapResult[] {
  return match.maps.filter(
    (map) => map.played && !map.technical
  );
}

// Список турниров.

export function getAllTournaments(): string[] {
  return [
    ...new Set(matches.map((match) => match.tournament)),
  ];
}

// Все матчи конкретного турнира.

export function getMatchesByTournament(
  tournament: string
): Match[] {
  return matches.filter(
    (match) => match.tournament === tournament
  );
}

// Поиск матча по ID.

export function getMatchById(id: string): Match | undefined {
  return matches.find((match) => match.id === id);
}
