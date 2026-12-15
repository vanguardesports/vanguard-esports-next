
import Link from "next/link";
import { notFound } from "next/navigation";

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
    (item) => item.nick.toLowerCase() === decodeURIComponent(nickname).toLowerCase()
  );

  if (!player) notFound();

  const stats = [
    { label: "Rating 2.0", value: "—" },
    { label: "K/D", value: "—" },
    { label: "ADR", value: "—" },
    { label: "KAST", value: "—" },
    { label: "HS%", value: "—" },
    { label: "Impact", value: "—" },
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
          Общая статистика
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
          Индивидуальные показатели будут опубликованы после
          проверки статистики официальных матчей.
        </p>
      </section>

      <section style={{
        padding: "35px 0",
        borderTop: "1px solid #292b2f"
      }}>
        <div style={{
          color: "#92969d",
          fontSize: 10,
          letterSpacing: 3
        }}>
          MATCH HISTORY
        </div>

        <h2 style={{ margin: "12px 0", fontSize: 27 }}>
          История матчей
        </h2>

        <p style={{
          color: "#858991",
          fontSize: 13,
          lineHeight: 1.7
        }}>
          История выступлений и индивидуальные показатели по картам
          появятся в этом разделе после подключения базы матчей.
        </p>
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
