"use client";

import Link from "next/link";
import { useState } from "react";

const nav = [
  ["Главная", "/"],
  ["Составы", "/rosters/"],
  ["Новости", "/news/"],
  ["Матчи", "/matches/"],
  ["Статистика", "/statistics/"],
  ["Турниры", "/tournaments/"],
  ["О нас", "/about/"],
  ["Контакты", "/contacts/"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">V<span>T</span></span>
        <span className="brand-name">VANGUARD<small>ESPORTS</small></span>
      </Link>
      <nav className={open ? "nav nav-open" : "nav"}>
        {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <button className="menu-button" aria-label="Открыть меню" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
    </header>
  );
}
