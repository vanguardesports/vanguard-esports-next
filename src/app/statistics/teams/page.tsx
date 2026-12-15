
import Link from "next/link";

const teams = [
  {
    id: "main",
    name: "VANGUARD MAIN",
    subtitle: "Основной состав",
    status: "MAIN ROSTER",
    description: "Главный соревновательный состав организации.",
    players: "5 игроков",
  },
  {
    id: "academy",
    name: "VANGUARD ACADEMY",
    subtitle: "Академический состав",
    status: "ACADEMY",
    description: "Развитие молодых игроков и участие в соревнованиях.",
    players: "5 игроков",
  },
  {
    id: "junior",
    name: "VANGUARD JUNIOR",
    subtitle: "Молодёжный состав",
    status: "JUNIOR",
    description: "Молодёжное направление организации.",
    players: "4 игрока + 1 открытый слот",
  },
  {
    id: "united",
    name: "VANGUARD UNITED",
    subtitle: "Дополнительный состав",
    status: "UNITED",
    description: "Соревновательный состав Vanguard Esports.",
    players: "5 игроков",
  },
];

export default function TeamsPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#08090b",
      color: "#f2f3f5",
      padding: "clamp(28px, 6vw, 76px) clamp(18px, 5vw, 72px)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          color: "#9298a2",
          fontSize: 12,
          letterSpacing: 4,
          fontWeight: 700,
          marginBottom: 16,
        }}>
          VANGUARD ESPORTS / ANALYTICS
        </div>

        <h1 style={{
          fontSize: "clamp(38px, 7vw, 76px)",
          lineHeight: 0.95,
          letterSpacing: -2,
          margin: "0 0 18px",
          fontWeight: 900,
        }}>
          TEAM DATABASE
        </h1>

        <p style={{
          color: "#9298a2",
          maxWidth: 620,
          lineHeight: 1.7,
          fontSize: 15,
          marginBottom: 42,
        }}>
          Статистика, результаты и история выступлений составов Vanguard Esports.
          Выберите команду, чтобы открыть её аналитический профиль.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          gap: 16,
        }}>
          {teams.map((team, index) => (
            <Link
              key={team.id}
              href={`/statistics/teams/${team.id}/`}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 250,
                padding: 24,
                textDecoration: "none",
                color: "inherit",
                background: "linear-gradient(145deg, #15181d, #0d0f12)",
                border: "1px solid #292d34",
                borderRadius: 5,
                transition: "border-color .2s, transform .2s",
              }}
            >
              <div>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 34,
                }}>
                  <span style={{
                    color: "#858c97",
                    fontSize: 11,
                    letterSpacing: 2,
                    fontWeight: 800,
                  }}>
                    {team.status}
                  </span>
                  <span style={{ color: "#555c66", fontSize: 13 }}>
                    0{index + 1}
                  </span>
                </div>

                <h2 style={{
                  fontSize: 25,
                  fontWeight: 900,
                  letterSpacing: -0.5,
                  margin: "0 0 8px",
                }}>
                  {team.name}
                </h2>

                <div style={{
                  color: "#c0c5cc",
                  fontSize: 13,
                  marginBottom: 14,
                }}>
                  {team.subtitle}
                </div>

                <p style={{
                  color: "#858c97",
                  fontSize: 13,
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {team.description}
                </p>
              </div>

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid #292d34",
                paddingTop: 17,
                marginTop: 28,
              }}>
                <span style={{ color: "#858c97", fontSize: 12 }}>
                  {team.players}
                </span>
                <span style={{
                  color: "#f2f3f5",
                  fontSize: 20,
                  fontWeight: 700,
                }}>
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div style={{
          marginTop: 34,
          paddingTop: 20,
          borderTop: "1px solid #22262c",
          color: "#666d77",
          fontSize: 11,
          letterSpacing: 1.5,
        }}>
          MORE THAN A TEAM. — VANGUARD ESPORTS
        </div>
      </div>
    </main>
  );
}
