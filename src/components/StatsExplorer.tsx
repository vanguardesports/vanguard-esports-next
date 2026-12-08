"use client";
import { useState } from "react";
import { matches } from "@/data/site";

export default function StatsExplorer() {
  const [team, setTeam] = useState("Все");
  const filtered = team === "Все" ? matches : matches.filter(m => m.team === team);
  return <div className="stats-explorer"><div className="filters">{["Все", "Main", "Academy", "United"].map(t => <button key={t} className={team === t ? "filter active" : "filter"} onClick={() => setTeam(t)}>{t}</button>)}</div><div className="match-list">{filtered.map((m, i) => <article className="match-row" key={`${m.team}-${m.opponent}-${i}`}><div><span className="eyebrow">{m.team} / {m.event}</span><h3>Vanguard vs {m.opponent}</h3><p>{m.date} · {m.note}</p><small>{m.maps}</small></div><div className="match-result"><b>{m.score}</b><span className={m.result === "WIN" ? "win" : "loss"}>{m.result}</span></div></article>)}</div></div>;
}
