
import Link from "next/link";
import {
  getMatchesByTeam,
  getTeamSummary,
  getPlayedMaps,
  type TeamName,
  type Match,
} from "@/data/statistics";

const teamInfo: Record<
  string,
  {
    name: TeamName;
    title: string;
    subtitle: string;
    players: string[];
    substitutes: string[];
    achievement: string;
  }
> = {
  main: {
    name: "Main",
    title: "VANGUARD MAIN",
    subtitle: "Основной состав",
    players: ["eerrrr", "marszak", "Bonus_0", "Katanafire", "dansik1"],
    substitutes: ["Whyallmute", "R3vennnnn44"],
    achievement: "Участие в Heaven Cup Ascension",
  },
  academy: {
    name: "Academy",
    title: "VANGUARD ACADEMY",
    subtitle: "Академический состав",
    players: ["l1nex", "rodyaipoteka", "QweeZ", "LunariX", "ShArikS"],
    substitutes: [],
    achievement: "Чемпион EGX League",
  },
  junior: {
    name: "Junior",
    title: "VANGUARD JUNIOR",
    subtitle: "Молодёжный состав",
    players: ["Sirovim", "Hhaakyyyuuu", "Marcelinex00", "dark3n"],
    substitutes: [],
    achievement: "Открытый слот набора",
  },
  united: {
    name: "United",
    title: "VANGUARD UNITED",
    subtitle: "Соревновательный состав",
    players: ["Vanil4k", "hardp0wer", "Hatr1", "Bloodik", "m1racle"],
    substitutes: ["Sos1ska", "todoroki"],
    achievement: "Полуфинал EGX League",
  },
};

export function generateStaticParams() {
  return Object.keys(teamInfo).map((team) => ({ team }));
}

function dateLabel(date: string | null) {
  if (!date) return "Дата не указана";

  const [year, month, day] = date.split("-");
  return `${day}.${month}.${year}`;
}

function mapRecord(match: Match) {
  const maps = getPlayedMaps(match);

  let wins = 0;
  let losses = 0;

  maps.forEach((map) => {
    if (!map.score) return;

    const [teamScore, opponentScore] = map.score.split(":").map(Number);

    if (!Number.isFinite(teamScore) || !Number.isFinite(opponentScore)) {
      return;
    }

    if (teamScore > opponentScore) wins++;
    else if (teamScore < opponentScore) losses++;
  });

  return { wins, losses, maps: maps.length };
}

function ResultBadge({ result }: { result: "win" | "loss" }) {
  const won = result === "win";

  return (
    <span
      style={{
        color: won ? "#8bd5a5" : "#f08c8c",
        border: `1px solid ${won ? "#315d42" : "#663737"}`,
        background: won ? "#14251b" : "#281719",
        padding: "5px 9px",
        fontSize: 10,
        fontWeight: 900,
        letterSpacing: 1,
      }}
    >
      {won ? "VICTORY" : "DEFEAT"}
    </span>
  );
}

export default async function TeamProfilePage({
  params,
}: {
  params: Promise<{ team: string }>;
}) {
  const { team: slug } = await params;
  const info = teamInfo[slug];

  if (!info) {
    return (
      <main style={pageStyle}>
        <h1>TEAM NOT FOUND</h1>
        <Link href="/statistics/teams/" style={linkStyle}>
          Вернуться к составам
        </Link>
      </main>
    );
  }

  const teamMatches = getMatchesByTeam(info.name);
  const summary = getTeamSummary(info.name);

  const allMapStats = teamMatches.reduce(
    (total, match) => {
      const record = mapRecord(match);
      total.maps += record.maps;
      total.wins += record.wins;
      total.losses += record.losses;
      return total;
    },
    { maps: 0, wins: 0, losses: 0 }
  );

  const tournaments = [...new Set(teamMatches.map((match) => match.tournament))];

  const technicalMatches = teamMatches.filter(
    (match) =>
      match.maps.length === 0 ||
      match.maps.some((map) => map.technical)
  ).length;

  const sortedMatches = [...teamMatches].sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return b.date.localeCompare(a.date);
  });

  return (
    <main style={pageStyle}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Link href="/statistics/teams/" style={backStyle}>
          ← ВСЕ СОСТАВЫ
        </Link>

        <div style={eyebrow}>VANGUARD ESPORTS / ANALYTICS / TEAM PROFILE</div>

        <section style={heroStyle}>
          <div style={emblemStyle}>VT</div>
          <div style={{ flex: 1 }}>
            <div style={eyebrow}>{info.subtitle.toUpperCase()}</div>
            <h1 style={titleStyle}>{info.title}</h1>
            <p style={mutedStyle}>{info.achievement}</p>
          </div>
          <div style={statusStyle}>OFFICIAL ROSTER</div>
        </section>

        <nav style={navStyle}>
          <a href="#overview" style={navLinkStyle}>Обзор</a>
          <a href="#matches" style={navLinkStyle}>Матчи</a>
          <a href="#roster" style={navLinkStyle}>Игроки</a>
          <a href="#tournaments" style={navLinkStyle}>Турниры</a>
        </nav>

        <section id="overview" style={sectionStyle}>
          <div style={sectionLabel}>01 / TEAM OVERVIEW</div>
          <h2 style={headingStyle}>Общая статистика</h2>

          <div style={statsGrid}>
            <StatCard label="МАТЧИ" value={summary.matches} />
            <StatCard label="ПОБЕДЫ" value={summary.wins} />
            <StatCard label="ПОРАЖЕНИЯ" value={summary.losses} />
            <StatCard label="WIN RATE" value={`${summary.winRate}%`} />
            <StatCard label="СЫГРАНО КАРТ" value={allMapStats.maps} />
            <StatCard label="ПОБЕДЫ НА КАРТАХ" value={allMapStats.wins} />
            <StatCard label="ПОРАЖЕНИЯ НА КАРТАХ" value={allMapStats.losses} />
            <StatCard label="ТУРНИРЫ" value={tournaments.length} />
          </div>

          <p style={footnoteStyle}>
            Учитываются официальные матчи из центральной базы.
            Технические результаты входят в матчевый баланс, но
            технические карты не учитываются в сыгранных картах.
          </p>
        </section>

        <section id="matches" style={sectionStyle}>
          <div style={sectionLabel}>02 / MATCH HISTORY</div>
          <h2 style={headingStyle}>История матчей</h2>

          {sortedMatches.length === 0 ? (
            <EmptyState text="Официальные матчи пока не внесены." />
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {sortedMatches.map((match) => {
                const record = mapRecord(match);

                return (
                  <article key={match.id} style={matchStyle}>
                    <div style={matchTopStyle}>
                      <span style={eyebrow}>{match.tournament}</span>
                      <span style={dateStyle}>{dateLabel(match.date)}</span>
                    </div>

                    <div style={matchMainStyle}>
                      <div style={{ flex: 1 }}>
                        <div style={opponentStyle}>{match.opponent}</div>
                        <div style={mutedSmallStyle}>
                          {match.stage}
                          {match.format ? ` · ${match.format}` : ""}
                        </div>
                      </div>

                      <div style={scoreStyle}>{match.score}</div>
                      <ResultBadge result={match.result} />
                    </div>

                    {match.maps.length > 0 && (
                      <div style={mapListStyle}>
                        {match.maps.map((map, index) => (
                          <div key={`${match.id}-${index}`} style={mapRowStyle}>
                            <span>{map.name}</span>
                            <span style={{ color: "#c5cad1" }}>
                              {map.technical
                                ? "Технический результат"
                                : map.score ?? "Счёт неизвестен"}
                              {map.overtime ? " · OT" : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {match.maps.length === 0 && (
                      <div style={technicalNoteStyle}>
                        Технический результат — карты не проводились.
                      </div>
                    )}

                    {match.notes?.map((note, index) => (
                      <p key={index} style={noteStyle}>{note}</p>
                    ))}

                    <div style={matchFooterStyle}>
                      {record.maps} сыграно карт
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section id="roster" style={sectionStyle}>
          <div style={sectionLabel}>03 / ACTIVE ROSTER</div>
          <h2 style={headingStyle}>Игроки состава</h2>

          <div style={rosterGrid}>
            {info.players.map((player, index) => (
              <Link
                key={player}
                href={`/statistics/players/${encodeURIComponent(player)}/`}
                style={playerStyle}
              >
                <span style={playerNumberStyle}>0{index + 1}</span>
                <span style={{ fontWeight: 800 }}>{player}</span>
                <span style={{ marginLeft: "auto", color: "#777f8a" }}>↗</span>
              </Link>
            ))}
          </div>

          {info.name === "Junior" && (
            <div style={technicalNoteStyle}>
              Открытый слот — набор пятого игрока.
            </div>
          )}

          {info.substitutes.length > 0 && (
            <>
              <h3 style={subheadingStyle}>Запасные игроки</h3>
              <div style={rosterGrid}>
                {info.substitutes.map((player) => (
                  <Link
                    key={player}
                    href={`/statistics/players/${encodeURIComponent(player)}/`}
                    style={playerStyle}
                  >
                    <span style={{ color: "#858c97", fontSize: 11 }}>SUB</span>
                    <span style={{ fontWeight: 800 }}>{player}</span>
                    <span style={{ marginLeft: "auto", color: "#777f8a" }}>↗</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>

        <section id="tournaments" style={sectionStyle}>
          <div style={sectionLabel}>04 / COMPETITIONS</div>
          <h2 style={headingStyle}>Турниры и лиги</h2>

          {tournaments.length === 0 ? (
            <EmptyState text="Турнирные выступления пока не зарегистрированы." />
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {tournaments.map((tournament) => {
                const tournamentMatches = teamMatches.filter(
                  (match) => match.tournament === tournament
                );
                const wins = tournamentMatches.filter(
                  (match) => match.result === "win"
                ).length;

                return (
                  <div key={tournament} style={tournamentStyle}>
                    <div>
                      <div style={opponentStyle}>{tournament}</div>
                      <div style={mutedSmallStyle}>
                        {tournamentMatches.length} матчей
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 900 }}>{wins} побед</div>
                      <div style={mutedSmallStyle}>
                        {tournamentMatches.length - wins} поражений
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <footer style={footerStyle}>
          VANGUARD ESPORTS · MORE THAN A TEAM.
          <div style={{ marginTop: 8 }}>
            Данные отображают только подтверждённые официальные результаты.
          </div>
        </footer>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={statCardStyle}>
      <div style={statLabelStyle}>{label}</div>
      <div style={statValueStyle}>{value}</div>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div style={emptyStyle}>{text}</div>;
}

const pageStyle = {
  minHeight: "100vh",
  background: "#08090b",
  color: "#f2f3f5",
  padding: "32px clamp(16px, 5vw, 64px) 80px",
};

const linkStyle = { color: "#fff" };
const backStyle = {
  display: "inline-block",
  color: "#aeb4bd",
  textDecoration: "none",
  fontSize: 11,
  letterSpacing: 1.5,
  fontWeight: 800,
  marginBottom: 34,
};
const eyebrow = {
  color: "#858c97",
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: 2,
};
const heroStyle = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap" as const,
  gap: 22,
  padding: "34px 0",
  borderBottom: "1px solid #292d34",
};
const emblemStyle = {
  width: 82,
  height: 82,
  display: "grid",
  placeItems: "center",
  background: "#171a1f",
  border: "1px solid #444b55",
  fontSize: 27,
  fontWeight: 900,
  letterSpacing: -2,
};
const titleStyle = {
  fontSize: "clamp(30px, 6vw, 58px)",
  lineHeight: 1,
  letterSpacing: -2,
  fontWeight: 900,
  margin: "10px 0",
};
const mutedStyle = { color: "#9298a2", fontSize: 13, margin: 0 };
const statusStyle = {
  marginLeft: "auto",
  border: "1px solid #3b414a",
  padding: "9px 12px",
  color: "#c2c7ce",
  fontSize: 10,
  letterSpacing: 1.5,
  fontWeight: 800,
};
const navStyle = {
  display: "flex",
  flexWrap: "wrap" as const,
  gap: 24,
  padding: "19px 0",
  borderBottom: "1px solid #292d34",
};
const navLinkStyle = {
  color: "#c4c9d0",
  textDecoration: "none",
  fontSize: 12,
  fontWeight: 700,
};
const sectionStyle = { paddingTop: 48, scrollMarginTop: 24 };
const sectionLabel = {
  color: "#858c97",
  fontSize: 10,
  letterSpacing: 2,
  fontWeight: 800,
  marginBottom: 10,
};
const headingStyle = {
  fontSize: "clamp(25px, 4vw, 36px)",
  fontWeight: 900,
  letterSpacing: -1,
  margin: "0 0 24px",
};
const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: 10,
};
const statCardStyle = {
  background: "#111317",
  border: "1px solid #292d34",
  padding: "20px 17px",
  minHeight: 92,
};
const statLabelStyle = {
  color: "#858c97",
  fontSize: 9,
  letterSpacing: 1.3,
  fontWeight: 800,
};
const statValueStyle = {
  fontSize: 29,
  fontWeight: 900,
  marginTop: 9,
  letterSpacing: -1,
};
const footnoteStyle = {
  color: "#777f89",
  fontSize: 11,
  lineHeight: 1.7,
  marginTop: 15,
};
const matchStyle = {
  background: "#111317",
  border: "1px solid #292d34",
  padding: "18px",
};
const matchTopStyle = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap" as const,
  gap: 10,
  marginBottom: 17,
};
const dateStyle = { color: "#858c97", fontSize: 11 };
const matchMainStyle = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap" as const,
  gap: 14,
};
const opponentStyle = { fontSize: 17, fontWeight: 900 };
const mutedSmallStyle = { color: "#858c97", fontSize: 11, marginTop: 5 };
const scoreStyle = {
  fontSize: 25,
  fontWeight: 900,
  letterSpacing: -1,
  marginRight: 4,
};
const mapListStyle = {
  borderTop: "1px solid #292d34",
  marginTop: 17,
  paddingTop: 10,
};
const mapRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap" as const,
  gap: 10,
  padding: "7px 0",
  color: "#9298a2",
  fontSize: 12,
};
const technicalNoteStyle = {
  color: "#aeb4bd",
  fontSize: 11,
  background: "#171a1f",
  padding: 12,
  marginTop: 12,
  lineHeight: 1.6,
};
const noteStyle = {
  color: "#858c97",
  fontSize: 11,
  lineHeight: 1.6,
  margin: "9px 0 0",
};
const matchFooterStyle = {
  borderTop: "1px solid #292d34",
  marginTop: 14,
  paddingTop: 11,
  color: "#858c97",
  fontSize: 10,
};
const rosterGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 9,
};
const playerStyle = {
  display: "flex",
  alignItems: "center",
  gap: 13,
  padding: 16,
  background: "#111317",
  border: "1px solid #292d34",
  color: "#f2f3f5",
  textDecoration: "none",
};
const playerNumberStyle = {
  color: "#858c97",
  fontSize: 11,
  fontWeight: 800,
};
const subheadingStyle = {
  fontSize: 13,
  color: "#aeb4bd",
  margin: "28px 0 13px",
};
const tournamentStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
  padding: 18,
  background: "#111317",
  border: "1px solid #292d34",
};
const emptyStyle = {
  padding: 24,
  background: "#111317",
  border: "1px solid #292d34",
  color: "#858c97",
  fontSize: 13,
};
const footerStyle = {
  borderTop: "1px solid #292d34",
  marginTop: 55,
  paddingTop: 22,
  color: "#858c97",
  fontSize: 10,
  letterSpacing: 1.5,
};
