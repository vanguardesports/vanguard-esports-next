
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMatchesByPlayer,
  getPlayerMapStats,
} from "@/data/statistics";

const players = [
  { nick: "l1nex", team: "Academy", role: "Captain" },
  { nick: "rodyaipoteka", team: "Academy", role: "Player" },
  { nick: "QweeZ", team: "Academy", role: "Player" },
  { nick: "LunariX", team: "Academy", role: "Player" },
  { nick: "ShArikS", team: "Academy", role: "Player" },

  { nick: "eerrrr", team: "Main", role: "Player" },
  { nick: "marszak", team: "Main", role: "Player" },
  { nick: "Bonus_0", team: "Main", role: "Player" },
  { nick: "Katanafire", team: "Main", role: "Captain" },
  { nick: "dansik1", team: "Main", role: "Player" },
  { nick: "Whyallmute", team: "Main", role: "Substitute" },
  { nick: "R3vennnnn44", team: "Main", role: "Substitute" },

  { nick: "Sirovim", team: "Junior", role: "Player" },
  { nick: "Hhaakyyyuuu", team: "Junior", role: "Player" },
  { nick: "Marcelinex00", team: "Junior", role: "Player" },
  { nick: "dark3n", team: "Junior", role: "Player" },

  { nick: "Vanil4k", team: "United", role: "Captain" },
  { nick: "hardp0wer", team: "United", role: "Player" },
  { nick: "Hatr1", team: "United", role: "Player" },
  { nick: "Bloodik", team: "United", role: "Player" },
  { nick: "m1racle", team: "United", role: "Player" },
  { nick: "Sos1ska", team: "United", role: "Substitute" },
  { nick: "todoroki", team: "United", role: "Substitute" },
];

export function generateStaticParams() {
  return players.map((player) => ({
    nickname: player.nick,
  }));
}

export default async function PlayerProfile({
  params,
}: {
  params: Promise<{ nickname: string }>;
}) {
  const { nickname } = await params;

  const player = players.find(
    (item) =>
      item.nick.toLowerCase() === nickname.toLowerCase()
  );

  if (!player) notFound();

  const mapStats = getPlayerMapStats(player.nick);
  const playerMatches = getMatchesByPlayer(player.nick);

  const ratings = mapStats
    .map((item) => item.stats.rating)
    .filter((rating): rating is number => rating !== undefined);

  const averageRating =
    ratings.length > 0
      ? (
          ratings.reduce((sum, rating) => sum + rating, 0) /
          ratings.length
        ).toFixed(2)
      : "—";

  const totalKills = mapStats.reduce(
    (sum, item) => sum + (item.stats.kills ?? 0),
    0
  );

  const totalDeaths = mapStats.reduce(
    (sum, item) => sum + (item.stats.deaths ?? 0),
    0
  );

  const hasKillDeathData = mapStats.some(
    (item) =>
      item.stats.kills !== undefined &&
      item.stats.deaths !== undefined
  );

  const kd =
    hasKillDeathData && totalDeaths > 0
      ? (totalKills / totalDeaths).toFixed(2)
      : "—";

  const stats = [
    { label: "AVERAGE RATING", value: averageRating },
    { label: "K/D", value: kd },
    { label: "MAPS WITH DATA", value: String(mapStats.length) },
    { label: "MATCHES WITH DATA", value: String(playerMatches.length) },
    { label: "ADR", value: "—" },
    { label: "KAST", value: "—" },
  ];

  return (
    <main style={{
      minHeight: "100vh",
      padding: "35px 5%",
      color: "#f2f2f2",
      background: "#090a0c",
      fontFamily: "Arial, Helvetica, sans-serif"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 15,
        paddingBottom: 22,
        borderBottom: "1px solid #292b2f"
      }}>
        <Link href="/statistics/players/" style={{
          color: "#c5c7cb",
          textDecoration: "none",
          fontSize: 11,
          letterSpacing: 2
        }}>
          ← PLAYER DATABASE
        </Link>
        <span style={{
          color: "#777b82",
          fontSize: 9,
          letterSpacing: 2
        }}>
          VANGUARD ANALYTICS
        </span>
      </div>

      <section style={{
        display: "flex",
        alignItems: "center",
        gap: 25,
        padding: "75px 0 55px",
        borderBottom: "1px solid #292b2f",
        flexWrap: "wrap"
      }}>
        <div style={{
          width: 110,
          height: 110,
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(145deg, #34373d, #17191d)",
          border: "1px solid #555960",
          fontSize: 48,
          fontWeight: 900
        }}>
          {player.nick.slice(0, 1).toUpperCase()}
        </div>

        <div>
          <div style={{
            color: "#92969d",
            fontSize: 10,
            letterSpacing: 3
          }}>
            VANGUARD ESPORTS · CS2
          </div>

          <h1 style={{
            margin: "13px 0",
            fontSize: "clamp(42px, 8vw, 76px)",
            lineHeight: 1,
            letterSpacing: -3
          }}>
            {player.nick}
          </h1>

          <div style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            color: "#aeb1b7",
            fontSize: 11
          }}>
            <span>{player.team.toUpperCase()}</span>
            <span>·</span>
            <span>{player.role.toUpperCase()}</span>
            <span>·</span>
            <span>COUNTER-STRIKE 2</span>
          </div>
        </div>
      </section>

      <section style={{ padding: "55px 0" }}>
        <div style={{
          color: "#92969d",
          fontSize: 10,
          letterSpacing: 3
        }}>
          CAREER OVERVIEW
        </div>

        <h2 style={{
          margin: "12px 0 28px",
          fontSize: 30
        }}>
          Индивидуальная статистика
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
          gap: 12
        }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{
              padding: "23px 18px",
              background: "#141518",
              border: "1px solid #303238"
            }}>
              <div style={{
                color: "#858991",
                fontSize: 10,
                letterSpacing: 1
              }}>
                {stat.label}
              </div>
              <div style={{
                marginTop: 13,
                fontSize: 29,
                fontWeight: 800
              }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <p style={{
          marginTop: 18,
          color: "#777b82",
          fontSize: 11,
          lineHeight: 1.7
        }}>
          Рейтинг рассчитан только по картам, для которых
          имеются подтверждённые индивидуальные данные.
          Это не полный карьерный показатель.
        </p>
      </section>

      <section style={{
        padding: "35px 0 55px",
        borderTop: "1px solid #292b2f"
      }}>
        <div style={{
          color: "#92969d",
          fontSize: 10,
          letterSpacing: 3
        }}>
          MAP PERFORMANCE
        </div>

        <h2 style={{ margin: "12px 0 25px", fontSize: 27 }}>
          Показатели по картам
        </h2>

        {mapStats.length > 0 ? (
          <div style={{
            display: "grid",
            gap: 10
          }}>
            {mapStats.map((item, index) => (
              <div key={`${item.match.id}-${item.map.name}-${index}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 15,
                  padding: "20px",
                  background: "#141518",
                  border: "1px solid #303238"
                }}
              >
                <div>
                  <strong style={{ fontSize: 15 }}>
                    {item.map.name}
                  </strong>
                  <div style={{
                    marginTop: 7,
                    color: "#858991",
                    fontSize: 11
                  }}>
                    {item.match.opponent} · {item.match.tournament}
                  </div>
                </div>

                <div style={{
                  display: "flex",
                  gap: 20,
                  flexWrap: "wrap",
                  color: "#c5c7cb",
                  fontSize: 12
                }}>
                  {item.stats.kills !== undefined &&
                   item.stats.deaths !== undefined &&
                   item.stats.assists !== undefined && (
                    <span>
                      {item.stats.kills}/{item.stats.deaths}/{item.stats.assists}
                    </span>
                  )}

                  <span>
                    Rating: {item.stats.rating ?? "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{
            color: "#858991",
            fontSize: 13,
            lineHeight: 1.7
          }}>
            Подтверждённые индивидуальные показатели этого
            игрока пока не внесены в базу.
          </p>
        )}
      </section>

      <section style={{
        padding: "35px 0 55px",
        borderTop: "1px solid #292b2f"
      }}>
        <div style={{
          color: "#92969d",
          fontSize: 10,
          letterSpacing: 3
        }}>
          MATCH HISTORY
        </div>

        <h2 style={{ margin: "12px 0 25px", fontSize: 27 }}>
          Матчи с подтверждёнными показателями
        </h2>

        {playerMatches.length > 0 ? (
          <div style={{ display: "grid", gap: 10 }}>
            {playerMatches.map((match) => (
              <div key={match.id} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
                padding: 20,
                background: "#141518",
                border: "1px solid #303238"
              }}>
                <div>
                  <strong>{match.opponent}</strong>
                  <div style={{
                    marginTop: 7,
                    color: "#858991",
                    fontSize: 11
                  }}>
                    {match.tournament} · {match.stage}
                  </div>
                </div>

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14
                }}>
                  <span style={{
                    color: match.result === "win" ? "#a9c5ad" : "#c99b9b",
                    fontWeight: 700
                  }}>
                    {match.score}
                  </span>
                  <span style={{
                    color: "#858991",
                    fontSize: 11
                  }}>
                    {match.team}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{
            color: "#858991",
            fontSize: 13,
            lineHeight: 1.7
          }}>
            Матчи с подтверждёнными индивидуальными показателями
            пока отсутствуют.
          </p>
        )}
      </section>

      <footer style={{
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 15,
        paddingTop: 22,
        borderTop: "1px solid #292b2f",
        color: "#777b82",
        fontSize: 9,
        letterSpacing: 2
      }}>
        <span>VANGUARD ESPORTS</span>
        <span>MORE THAN A TEAM.</span>
      </footer>
    </main>
  );
}
