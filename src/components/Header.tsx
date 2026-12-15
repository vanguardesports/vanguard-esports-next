
"use client";

import Link from "next/link";
import { useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${basePath}${path}`;

const sections = [
  {
    number: "01",
    title: "Главная",
    href: "/home/",
  },
  {
    number: "02",
    title: "Организация",
    href: "/about/",
  },
  {
    number: "03",
    title: "Составы",
    href: "/rosters/",
  },
  {
    number: "04",
    title: "Соревнования",
    href: "/matches/",
    children: [
      { title: "Матчи", href: "/matches/" },
      { title: "Турниры и лиги", href: "/tournaments/" },
    ],
  },
  {
    number: "05",
    title: "Статистика",
    href: "/statistics/",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="v-header">
        <Link
          href="/home/"
          className="v-header-logo"
          aria-label="Vanguard Esports — главная"
          onClick={() => setOpen(false)}
        >
          <img src={assetPath("/vt.png")} alt="Vanguard VT" />
        </Link>

        <div className="v-header-caption">
          VANGUARD ESPORTS
        </div>

        <button
          className={`v-menu-button ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        className={`v-menu-backdrop ${open ? "visible" : ""}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`v-menu-panel ${open ? "open" : ""}`}>
        <div className="v-menu-top">
          <span>VANGUARD ESPORTS</span>
          <span>MENU / 2026</span>
        </div>

        <nav className="v-menu-links">
          {sections.map((section) => (
            <div className="v-menu-section" key={section.number}>
              <Link
                href={section.href}
                onClick={() => setOpen(false)}
                className="v-menu-link"
              >
                <span className="v-menu-number">{section.number}</span>
                <span>{section.title}</span>
                <span className="v-menu-arrow">↗</span>
              </Link>

              {section.children && (
                <div className="v-menu-children">
                  {section.children.map((child) => (
                    <Link
                      href={child.href}
                      key={child.href}
                      onClick={() => setOpen(false)}
                    >
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="v-menu-bottom">
          <span>MORE THAN A TEAM.</span>
          <span>INDEPENDENT ESPORTS ORGANIZATION</span>
        </div>
      </aside>
    </>
  );
}
