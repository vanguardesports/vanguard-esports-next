import Link from "next/link";
import { achievements, news } from "@/data/site";
import ChickenGame from "@/components/ChickenGame";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <span className="eyebrow">INDEPENDENT ESPORTS ORGANIZATION</span>
          <h1>
            MORE THAN
            <br />
            <span>A TEAM.</span>
          </h1>
          <p>
            Мы строим команду, которая стремится к большему.
            <br />
            Дисциплина. Развитие. Результат.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" href="/rosters/">
              Наши составы <span>↗</span>
            </Link>
            <Link className="button button-outline" href="/about/">
              Об организации
            </Link>
          </div>
        </div>
        <div className="hero-index">V / 001</div>
        <div className="hero-vertical">VANGUARD ESPORTS · EST. 2026</div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE ORGANIZATION</span>
            <h2>
              Система. Команда. <em>Цель.</em>
            </h2>
          </div>
          <Link href="/about/" className="text-link">
            Подробнее ↗
          </Link>
        </div>

        <div className="achievement-grid">
          {achievements.map((a) => (
            <div className="achievement" key={a.label}>
              <b>{a.value}</b>
              <strong>{a.label}</strong>
              <span>{a.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LATEST UPDATES</span>
            <h2>
              Последние <em>новости.</em>
            </h2>
          </div>
          <Link href="/news/" className="text-link">
            Все новости ↗
          </Link>
        </div>

        <div className="news-grid">
          {news.slice(0, 3).map((n) => (
            <article className="news-card" key={n.title}>
              <span className="eyebrow">
                {n.tag} / {n.date}
              </span>
              <h3>{n.title}</h3>
              <p>{n.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">TAKE A BREAK</span>
            <h2>
              Vanguard <em>challenge.</em>
            </h2>
          </div>
        </div>
        <ChickenGame />
      </section>
    </>
  );
}
