"use client";
import { useState } from "react";

export default function ChickenGame() {
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [position, setPosition] = useState(50);
  const [time, setTime] = useState(30);
  function start() {
    setScore(0); setTime(30); setStarted(true);
    let remaining = 30;
    const timer = window.setInterval(() => {
      remaining -= 1; setTime(remaining);
      if (remaining <= 0) { window.clearInterval(timer); setStarted(false); }
    }, 1000);
  }
  return <div className="game-card"><div className="game-top"><span className="eyebrow">VANGUARD MINI GAME</span><span className="game-score">SCORE: {score} · {time}s</span></div><div className="game-field"><button className="chicken" style={{ left: `${position}%` }} disabled={!started} onClick={() => { setScore(score + 1); setPosition(8 + Math.random() * 84); }}>✦</button><span className="game-hint">{started ? "Лови символ Vanguard!" : "Запусти игру и набери очки за 30 секунд"}</span></div><button className="button button-light" onClick={start}>{started ? "Начать заново" : "Играть"}</button></div>;
}
