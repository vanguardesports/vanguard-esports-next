
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMatchesByTeam,
  getPlayedMaps,
  getTeamAnalytics,
  type TeamName,
  type Match,
} from "@/data/statistics";

type TeamInfo = {
  id: string;
  name: TeamName;
  title: string;
  description: string;
  status: string;
  players: string[];
  substitutes: string[];
  captain: string;
};

const teamInfo: Record<string, TeamInfo> = {
  main: {
    id: "main",
    name: "Main",
    title: "Vanguard Main",
    description: "Основной соревновательный состав организации.",
    status: "MAIN ROSTER",
    captain: "Katanafire",
    players: [
      "eerrrr",
      "marszak",
      "Bonus_0",
      "Katanafire",
      "dansik1",
    ],
    substitutes: ["Whyallmute", "R3vennnnn44"],
  },

  academy: {
    id: "academy",
    name: "Academy",
    title: "Vanguard Academy",
    description: "Академический состав Vanguard Esports.",
    status: "ACADEMY ROSTER",
    captain: "l1nex",
    players: [
      "l1nex",
      "rodyaipoteka",
      "QweeZ",
      "LunariX",
      "ShArikS",
    ],
    substitutes: [],
  },

  junior: {
    id: "junior",
    name: "Junior",
    title: "Vanguard Junior",
    description: "Молодёжное направление организации.",
    status: "JUNIOR ROSTER",
    captain: "Не назначен",
    players: [
      "Sirovim",
      "Hhaakyyyuuu",
      "Marcelinex00",
      "dark3n",
      "OPEN SLOT",
    ],
    substitutes: [],
  },

  united: {
    id: "united",
    name: "United",
    title: "Vanguard United",
    description: "Дополнительный соревновательный состав организации.",
    status: "UNITED ROSTER",
    captain: "Vanil4k",
    players: [
      "Vanil4k",
      "hardp0wer",
      "Hatr1",
      "Bloodik",
      "m1racle",
    ],
    substitutes: ["Sos1ska", "todoroki"],
  },
};

export function generateStaticParams() {
  return Object.keys(teamInfo).map((team) => ({ team }));
}

function formatDate(date: string | null) {
  if (!date) return "Дата не указана";

  return new Date(`${date}T00:00:00`).toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function getRoundDifference(forRounds: number, againstRounds: number) {
  const difference = forRounds - againstRounds;

  return `${difference > 0 ? "+" : ""}${difference}`;
}

function SectionHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description?: string;
}) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ color: "#858585", fontSize: 11, letterSpacing: 3 }}>
        {number} / VANGUARD ANALYTICS
      </div>
      <h2
        style={{
          color: "#f5f5f5",
          fontSize: 25,
          margin: "8px 0 5px",
          fontWeight: 800,
          letterSpacing: -0.8,
        }}
      >
        {title}
      </h2>
      {description && (
        <p style={{ color: "#858585", fontSize: 13, margin: 0 }}>
          {description}
        </p>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string | number;
  detail?: string;
}) {
  return (
    <div
      style={{
        background: "linear-gradient(145deg, #171717, #101010)",
        border: "1px solid #292929",
        borderRadius: 13,
        padding: "20px 19px",
        minWidth: 0,
      }}
    >
      <div
        style={{
          color: "#858585",
          fontSize: 10,
          letterSpacing: 1.8,
          fontWeight: 700,
        }}
      >
        {label}
      </div>
      <div
        style={{
          color: "#f5f5f5",
          fontSize: 30,
          fontWeight: 850,
          marginTop: 10,
          letterSpacing: -1,
        }}
      >
        {value}
      </div>
      {detail && (
        <div style={{ color: "#777", fontSize: 11, marginTop: 5 }}>
          {detail}
        </div>
      )}
    </div>
  );
}

function MatchCard({ match }: { match: Match }) {
  const playedMaps = getPlayedMaps(match);

  return (
    <div
      style={{
        background: "#111",
        border: "1px solid #292929",
        borderRadius: 12,
        padding: 18,
        marginBottom: 11,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div style={{ color: "#858585", fontSize: 11 }}>
            {match.tournament} · {match.stage}
          </div>
          <div
            style={{
              color: "#f5f5f5",
              fontSize: 17,
              fontWeight: 800,
              marginTop: 6,
            }}
          >
            Vanguard {match.team} <span style={{ color: "#777" }}>vs</span>{" "}
            {match.opponent}
          </div>
          <div style={{ color: "#777", fontSize: 11, marginTop: 5 }}>
            {formatDate(match.date)}
            {match.format ? ` · ${match.format}` : ""}
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div
            style={{
              color: match.result === "win" ? "#8bd5a0" : "#e18b8b",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            {match.result === "win" ? "VICTORY" : "DEFEAT"}
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 25,
              fontWeight: 850,
              marginTop: 4,
            }}
          >
            {match.score}
          </div>
        </div>
      </div>

      {playedMaps.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginTop: 16,
          }}
        >
          {playedMaps.map((map, index) => (
            <div
              key={`${match.id}-${map.name}-${index}`}
              style={{
                background: "#1c1c1c",
                border: "1px solid #303030",
                borderRadius: 7,
                padding: "8px 11px",
                display: "flex",
                gap: 9,
                alignItems: "center",
              }}
            >
              <span style={{ color: "#aaa", fontSize: 11 }}>
                {map.name}
              </span>
              <span style={{ color: "#fff", fontSize: 12, fontWeight: 800 }}>
                {map.score}
              </span>
              {map.overtime && (
                <span style={{ color: "#999", fontSize: 9 }}>OT</span>
              )}
            </div>
          ))}
        </div>
      )}

      {match.notes && match.notes.length > 0 && (
        <div style={{ marginTop: 12 }}>
          {match.notes.map((note, index) => (
            <div
              key={index}
              style={{
                color: "#777",
                fontSize: 11,
                lineHeight: 1.6,
              }}
            >
              {note}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function TeamProfilePage({
  params,
}: {
  params: Promise<{ team: string }>;
}) {
  const { team: teamId } = await params;
  const info = teamInfo[teamId.toLowerCase()];

  if (!info) notFound();

  const team = info.name;
  const analytics = getTeamAnalytics(team);
  const teamMatches = getMatchesByTeam(team);

  const summary = analytics.summary;
  const roundDifference = getRoundDifference(
    analytics.totalRoundsFor,
    analytics.totalRoundsAgainst
  );

  const sortedMatches = [...teamMatches].sort((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? "")
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080808",
        color: "#f5f5f5",
        padding: "35px 20px 90px",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <Link
          href="/statistics/teams/"
          style={{
            color: "#999",
            textDecoration: "none",
            fontSize: 12,
            letterSpacing: 1,
          }}
        >
          ← ВСЕ КОМАНДЫ
        </Link>

        {/* TEAM HEADER */}
        <section
          style={{
            marginTop: 25,
            padding: "34px 30px",
            border: "1px solid #303030",
            borderRadius: 17,
            background:
              "radial-gradient(ellipse at 85% 20%, #292929 0%, #151515 35%, #0d0d0d 75%)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              color: "#aaa",
              fontSize: 10,
              letterSpacing: 3,
              fontWeight: 800,
            }}
          >
            {info.status}
          </div>

          <h1
            style={{
              fontSize: "clamp(34px, 7vw, 58px)",
              fontWeight: 900,
              letterSpacing: -2,
              margin: "13px 0 8px",
            }}
          >
            {info.title}
          </h1>

          <p style={{ color: "#999", fontSize: 14, margin: 0 }}>
            {info.description}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 9,
              marginTop: 25,
            }}
          >
            <span
              style={{
                background: "#242424",
                border: "1px solid #3a3a3a",
                borderRadius: 30,
                padding: "8px 13px",
                color: "#ddd",
                fontSize: 11,
              }}
            >
              CS2
            </span>
            <span
              style={{
                background: "#242424",
                border: "1px solid #3a3a3a",
                borderRadius: 30,
                padding: "8px 13px",
                color: "#ddd",
                fontSize: 11,
              }}
            >
              Captain: {info.captain}
            </span>
            <span
              style={{
                background: "#242424",
                border: "1px solid #3a3a3a",
                borderRadius: 30,
                padding: "8px 13px",
                color: "#ddd",
                fontSize: 11,
              }}
            >
              {info.players.length} roster slots
            </span>
          </div>
        </section>

        {/* OVERALL METRICS */}
        <section style={{ marginTop: 45 }}>
          <SectionHeading
            number="01"
            title="Общая статистика"
            description="Официальные матчи Vanguard Esports."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
              gap: 12,
            }}
          >
            <MetricCard
              label="MATCHES"
              value={summary.matches}
              detail="Официальные матчи"
            />
            <MetricCard
              label="WIN RATE"
              value={`${summary.winRate}%`}
              detail="Доля побед"
            />
            <MetricCard
              label="WINS"
              value={summary.wins}
              detail="Победы"
            />
            <MetricCard
              label="LOSSES"
              value={summary.losses}
              detail="Поражения"
            />
            <MetricCard
              label="MAPS PLAYED"
              value={analytics.playedMaps}
              detail="Сыгранные карты"
            />
            <MetricCard
              label="ROUND DIFFERENCE"
              value={roundDifference}
              detail={`${analytics.totalRoundsFor} : ${analytics.totalRoundsAgainst}`}
            />
          </div>
        </section>

        {/* MAP ANALYTICS */}
        <section style={{ marginTop: 50 }}>
          <SectionHeading
            number="02"
            title="Аналитика карт"
            description="Результаты только реально сыгранных карт. Технические результаты исключены."
          />

          {analytics.mapStats.length === 0 ? (
            <div
              style={{
                padding: 25,
                border: "1px solid #292929",
                borderRadius: 12,
                color: "#888",
                background: "#111",
                fontSize: 13,
              }}
            >
              Пока нет подтверждённых результатов сыгранных карт.
            </div>
          ) : (
            <div
              style={{
                overflowX: "auto",
                border: "1px solid #292929",
                borderRadius: 12,
                background: "#111",
              }}
            >
              <table
                style={{
                  width: "100%",
                  minWidth: 570,
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <thead>
                  <tr style={{ color: "#888", fontSize: 10, letterSpacing: 1 }}>
                    {[
                      "MAP",
                      "PLAYED",
                      "W",
                      "L",
                      "WIN RATE",
                      "ROUNDS",
                    ].map((heading) => (
                      <th
                        key={heading}
                        style={{
                          padding: "15px 16px",
                          borderBottom: "1px solid #303030",
                        }}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {analytics.mapStats.map((map) => (
                    <tr key={map.name}>
                      <td
                        style={{
                          padding: "16px",
                          fontWeight: 800,
                          borderBottom: "1px solid #242424",
                        }}
                      >
                        {map.name}
                      </td>
                      <td style={{ padding: 16, color: "#bbb" }}>
                        {map.played}
                      </td>
                      <td style={{ padding: 16, color: "#8bd5a0" }}>
                        {map.wins}
                      </td>
                      <td style={{ padding: 16, color: "#e18b8b" }}>
                        {map.losses}
                      </td>
                      <td style={{ padding: 16, fontWeight: 800 }}>
                        {map.winRate}%
                      </td>
                      <td style={{ padding: 16, color: "#aaa" }}>
                        {map.roundsFor}:{map.roundsAgainst}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* FORM */}
        <section style={{ marginTop: 50 }}>
          <SectionHeading
            number="03"
            title="Последние результаты"
            description="Матчи с известной датой, отсортированные от новых к старым."
          />

          {analytics.form.length === 0 ? (
            <div
              style={{
                color: "#888",
                background: "#111",
                border: "1px solid #292929",
                borderRadius: 12,
                padding: 22,
                fontSize: 13,
              }}
            >
              Пока недостаточно датированных матчей для отображения формы.
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 9,
                marginBottom: 18,
              }}
            >
              {analytics.form.map((entry) => (
                <div
                  key={entry.matchId}
                  style={{
                    flex: "1 1 150px",
                    background: "#141414",
                    border: "1px solid #303030",
                    borderRadius: 10,
                    padding: 13,
                  }}
                >
                  <div
                    style={{
                      color: entry.result === "win" ? "#8bd5a0" : "#e18b8b",
                      fontSize: 10,
                      fontWeight: 900,
                      letterSpacing: 1,
                    }}
                  >
                    {entry.result === "win" ? "WIN" : "LOSS"}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 800, marginTop: 7 }}>
                    vs {entry.opponent}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 900, marginTop: 5 }}>
                    {entry.score}
                  </div>
                  <div style={{ color: "#777", fontSize: 10, marginTop: 6 }}>
                    {formatDate(entry.date)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* TOURNAMENTS */}
        <section style={{ marginTop: 50 }}>
          <SectionHeading
            number="04"
            title="Турнирная статистика"
            description="Результаты команды в отдельных турнирах."
          />

          {analytics.tournaments.length === 0 ? (
            <p style={{ color: "#888" }}>Турнирных данных пока нет.</p>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {analytics.tournaments.map((tournament) => (
                <div
                  key={tournament.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 15,
                    flexWrap: "wrap",
                    background: "#111",
                    border: "1px solid #292929",
                    borderRadius: 11,
                    padding: "17px 19px",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15 }}>
                      {tournament.name}
                    </div>
                    <div style={{ color: "#888", fontSize: 11, marginTop: 5 }}>
                      {tournament.matches} матчей · {tournament.wins} побед ·{" "}
                      {tournament.losses} поражений
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 22, fontWeight: 900 }}>
                      {tournament.winRate}%
                    </div>
                    <div
                      style={{
                        color: "#888",
                        fontSize: 9,
                        letterSpacing: 1,
                      }}
                    >
                      WIN RATE
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* MATCH HISTORY */}
        <section style={{ marginTop: 50 }}>
          <SectionHeading
            number="05"
            title="История матчей"
            description="Все зарегистрированные официальные матчи состава."
          />

          {sortedMatches.length === 0 ? (
            <div style={{ color: "#888", fontSize: 13 }}>
              Официальных матчей пока нет.
            </div>
          ) : (
            sortedMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))
          )}
        </section>

        {/* ROSTER */}
        <section style={{ marginTop: 50 }}>
          <SectionHeading
            number="06"
            title="Состав команды"
            description="Текущий ростер Vanguard Esports."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 10,
            }}
          >
            {info.players.map((player, index) => (
              <div
                key={player}
                style={{
                  background: "#141414",
                  border: "1px solid #303030",
                  borderRadius: 10,
                  padding: 17,
                }}
              >
                <div style={{ color: "#777", fontSize: 10 }}>
                  PLAYER 0{index + 1}
                </div>
                <div
                  style={{
                    color: player === "OPEN SLOT" ? "#888" : "#fff",
                    fontSize: 16,
                    fontWeight: 800,
                    marginTop: 7,
                  }}
                >
                  {player}
                </div>
                {player === info.captain && (
                  <div
                    style={{
                      color: "#aaa",
                      fontSize: 9,
                      marginTop: 7,
                      letterSpacing: 1,
                    }}
                  >
                    TEAM CAPTAIN
                  </div>
                )}
                {player === "OPEN SLOT" && (
                  <div style={{ color: "#888", fontSize: 9, marginTop: 7 }}>
                    RECRUITMENT
                  </div>
                )}
              </div>
            ))}
          </div>

          {info.substitutes.length > 0 && (
            <div style={{ marginTop: 22 }}>
              <div
                style={{
                  color: "#888",
                  fontSize: 10,
                  letterSpacing: 2,
                  marginBottom: 12,
                }}
              >
                SUBSTITUTES
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                {info.substitutes.map((player) => (
                  <span
                    key={player}
                    style={{
                      background: "#171717",
                      border: "1px solid #303030",
                      borderRadius: 7,
                      padding: "10px 13px",
                      fontSize: 12,
                      color: "#ccc",
                    }}
                  >
                    {player}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* FOOTER */}
        <div
          style={{
            marginTop: 65,
            paddingTop: 22,
            borderTop: "1px solid #292929",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            color: "#666",
            fontSize: 10,
            letterSpacing: 1,
          }}
        >
          <span>VANGUARD ESPORTS · MORE THAN A TEAM.</span>
          <span>OFFICIAL STATISTICS DATABASE</span>
        </div>
      </div>
    </div>
  );
}
