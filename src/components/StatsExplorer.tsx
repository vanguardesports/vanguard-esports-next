
"use client";

import { useState } from "react";
import { matches } from "@/data/site";

export default function StatsExplorer() {
  const [team, setTeam] = useState("Все");

  const filtered =
    team === "Все"
      ? matches
      : matches.filter((match) => match.team === team);

  return (
    <div className="stats-explorer">
      <div className="filters">
        {["Все", "Main", "Academy", "Junior", "United"].map((item) => (
          <button
            key={item}
            className={team === item ? "filter active" : "filter"}
            onClick={() => setTeam(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="match-list">
        {filtered.map((match, index) => (
          <article
            className="match-row"
            key={`${match.team}-${match.opponent}-${match.date}-${index}`}
          >
            <div>
              <span className="eyebrow">
                {match.team} / {match.event}
              </span>

              <h3>Vanguard vs {match.opponent}</h3>

              <p>
                {match.date} · {match.note}
              </p>

              <small>{match.maps}</small>
            </div>

            <div className="match-result">
              <b>{match.score}</b>

              <span className={match.result === "WIN" ? "win" : "loss"}>
                {match.result}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
