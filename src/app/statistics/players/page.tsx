
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./players.module.css";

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

const filters = ["Все", "Main", "Academy", "Junior", "United"];

export default function PlayersPage() {
  const [search, setSearch] = useState("");
  const [team, setTeam] = useState("Все");

  const filteredPlayers = useMemo(() => {
    return players.filter((player) => {
      const matchesSearch = player.nick
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesTeam =
        team === "Все" || player.team === team;

      return matchesSearch && matchesTeam;
    });
  }, [search, team]);

  return (
    <main className={styles.page}>
      <div className={styles.topline}>
        <Link href="/statistics/" className={styles.back}>
          ← ANALYTICS
        </Link>
        <span className={styles.database}>PLAYER DATABASE / 2026</span>
      </div>

      <section className={styles.hero}>
        <span className={styles.eyebrow}>VANGUARD ESPORTS · CS2</span>
        <h1>
          PLAYER
          <br />
          <span>DATABASE.</span>
        </h1>
        <p>
          Игроки организации, составы и индивидуальная
          история выступлений.
        </p>

        <div className={styles.total}>
          <strong>{players.length}</strong>
          <span>REGISTERED PLAYERS</span>
        </div>
      </section>

      <section className={styles.directory}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>ROSTER DIRECTORY</span>
            <h2>ИГРОКИ VANGUARD</h2>
          </div>
          <span className={styles.count}>
            {filteredPlayers.length} / {players.length}
          </span>
        </div>

        <input
          className={styles.search}
          type="search"
          placeholder="Поиск по никнейму..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setTeam(filter)}
              className={team === filter ? styles.activeFilter : ""}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className={styles.list}>
          {filteredPlayers.map((player, index) => (
            <Link
              href={`/statistics/players/${encodeURIComponent(player.nick)}/`}
              className={styles.player}
              key={player.nick}
            >
              <span className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className={styles.avatar}>
                {player.nick.slice(0, 1).toUpperCase()}
              </span>

              <span className={styles.identity}>
                <strong>{player.nick}</strong>
                <small>{player.role}</small>
              </span>

              <span className={styles.team}>
                {player.team.toUpperCase()}
              </span>

              <span className={styles.arrow}>↗</span>
            </Link>
          ))}

          {filteredPlayers.length === 0 && (
            <div className={styles.empty}>
              Игроки не найдены.
            </div>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        VANGUARD ESPORTS
        <span>MORE THAN A TEAM.</span>
      </footer>
    </main>
  );
}

