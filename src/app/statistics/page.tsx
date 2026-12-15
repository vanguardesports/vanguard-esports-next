
import Link from "next/link";
import styles from "./statistics.module.css";

const sections = [
  {
    number: "01",
    title: "ИГРОКИ",
    subtitle: "PLAYER DATABASE",
    description:
      "Индивидуальные профили, рейтинги, показатели эффективности и история выступлений игроков Vanguard.",
    href: "/statistics/players/",
    icon: "01",
  },
  {
    number: "02",
    title: "КОМАНДЫ",
    subtitle: "TEAM DATABASE",
    description:
      "Составы организации, результаты матчей, турниры, командная статистика и достижения.",
    href: "/statistics/teams/",
    icon: "02",
  },
];

export default function Statistics() {
  return (
    <main className={styles.page}>
      <div className={styles.topline}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>V</span>
          <div>
            <strong>VANGUARD</strong>
            <span>ANALYTICS</span>
          </div>
        </div>

        <div className={styles.status}>
          <span className={styles.statusDot} />
          DATABASE SYSTEM
        </div>
      </div>

      <section className={styles.hero}>
        <span className={styles.eyebrow}>
          OFFICIAL PERFORMANCE DATABASE
        </span>

        <h1>
          MORE THAN
          <br />
          <span>NUMBERS.</span>
        </h1>

        <p>
          Аналитическая платформа Vanguard Esports.
          Изучайте индивидуальные показатели игроков
          и результаты команд.
        </p>

        <div className={styles.meta}>
          <span>COUNTER-STRIKE 2</span>
          <span>SEASON 2026</span>
          <span>VANGUARD ESPORTS</span>
        </div>
      </section>

      <section className={styles.selection}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>EXPLORE DATABASE</span>
            <h2>ВЫБЕРИТЕ РАЗДЕЛ</h2>
          </div>
          <span className={styles.sectionNumber}>01 / 02</span>
        </div>

        <div className={styles.cards}>
          {sections.map((section) => (
            <Link
              href={section.href}
              key={section.number}
              className={styles.card}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardNumber}>
                  {section.number}
                </span>
                <span className={styles.cardArrow}>↗</span>
              </div>

              <div className={styles.cardContent}>
                <span className={styles.cardSubtitle}>
                  {section.subtitle}
                </span>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </div>

              <div className={styles.cardBottom}>
                <span>OPEN DATABASE</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>VANGUARD ESPORTS</span>
        <span>MORE THAN A TEAM.</span>
        <span>ANALYTICS PLATFORM · 2026</span>
      </footer>
    </main>
  );
}
