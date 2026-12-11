
import Image from "next/image";
import Link from "next/link";
import { achievements, news } from "@/data/site";
import ChickenGame from "@/components/ChickenGame";

const rosters = [
  {
    number: "01",
    name: "VANGUARD",
    division: "MAIN",
    description: "Основной соревновательный состав организации.",
    href: "/rosters/",
  },
  {
    number: "02",
    name: "VANGUARD",
    division: "ACADEMY",
    description: "Развитие молодых игроков и соревновательного опыта.",
    href: "/rosters/",
  },
  {
    number: "03",
    name: "VANGUARD",
    division: "JUNIOR",
    description: "Молодёжное направление Vanguard Esports.",
    href: "/rosters/",
  },
  {
    number: "04",
    name: "VANGUARD",
    division: "UNITED",
    description: "Отдельное соревновательное подразделение.",
    href: "/rosters/",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />

        <div className="hero-media">
          <Image
            src="/hawk.png"
            alt="Vanguard Esports Hawk"
            width={900}
            height={900}
            priority
          />
        </div>

        <Image
          className="hero-logo"
          src="/vt.png"
          alt="Vanguard VT"
          width={300}
          height={300}
          priority
        />

        <div className="hero-content">
          <span className="eyebrow">
            INDEPENDENT ESPORTS ORGANIZATION
          </span>

          <h1>
            MORE THAN
            <br />
            <span>A TEAM.</span>
          </h1>

          <p>
            Мы не просто создаём составы.
            <br />
            Мы строим организацию, объединённую
            <br />
            общей целью и стремлением к развитию.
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
        <div className="hero-vertical">
          VANGUARD ESPORTS · MORE THAN A TEAM
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line" />
          <span>EST. 2026</span>
        </div>
      </section>

      <section className="section matches-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">COMPETITIVE HISTORY</span>
            <h2>
              Последние <em>матчи.</em>
            </h2>
            <p className="section-description">
              Результаты выступлений Vanguard Esports.
            </p>
          </div>

          <Link href="/matches/" className="text-link">
            Все матчи ↗
          </Link>
        </div>

        <div className="match-strip">
          <div className="match-feature match-placeholder">
            <span className="eyebrow">MATCH CENTER</span>
            <h3>История матчей Vanguard</h3>
            <p>
              Подробные результаты, соперники и статистика
              доступны в разделе матчей.
            </p>
            <Link href="/matches/" className="text-link">
              Открыть матчи ↗
            </Link>
          </div>

          <div className="match-feature match-placeholder">
            <span className="eyebrow">TEAM PERFORMANCE</span>
            <h3>Статистика выступлений</h3>
            <p>
              Индивидуальные показатели игроков и командная
              аналитика.
            </p>
            <Link href="/statistics/" className="text-link">
              Смотреть статистику ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="section roster-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR DIVISIONS</span>
            <h2>
              Четыре состава.
              <br />
              <em>Одна организация.</em>
            </h2>
          </div>

          <Link href="/rosters/" className="text-link">
            Все составы ↗
          </Link>
        </div>

        <div className="roster-showcase">
          {rosters.map((roster) => (
            <Link
              href={roster.href}
              className="roster-tile"
              key={roster.number}
            >
              <div className="roster-head">
                <span className="eyebrow">VANGUARD ESPORTS</span>
                <span className="roster-number">{roster.number}</span>
              </div>

              <div>
                <h3>{roster.name}</h3>
                <h3 className="roster-division">
                  {roster.division}
                </h3>
                <p>{roster.description}</p>
              </div>

              <span className="roster-open">
                Открыть состав <span>↗</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LATEST UPDATES</span>
            <h2>
              Новости <em>организации.</em>
            </h2>
          </div>

          <Link href="/news/" className="text-link">
            Все новости ↗
          </Link>
        </div>

        <div className="news-grid">
          {news.slice(0, 3).map((item) => (
            <article className="news-card" key={item.title}>
              <span className="eyebrow">
                {item.tag} / {item.date}
              </span>

              <h3>{item.title}</h3>
              <p>{item.body}</p>

              <Link href="/news/" className="text-link">
                Подробнее ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section organization-section">
        <div className="organization-feature">
          <div className="organization-copy">
            <span className="eyebrow">MORE THAN A TEAM</span>

            <h2>
              Больше,
              <br />
              чем <em>команда.</em>
            </h2>

            <p>
              Vanguard Esports — организация, ориентированная
              на развитие игроков, командную дисциплину
              и достижение спортивных результатов.
            </p>

            <Link href="/about/" className="button button-outline">
              Узнать о Vanguard <span>↗</span>
            </Link>
          </div>

          <div className="organization-visual">
            <Image
              src="/hawk.png"
              alt="Vanguard Hawk"
              width={600}
              height={600}
            />

            <span className="organization-stamp">
              VANGUARD / ESPORTS
            </span>
          </div>
        </div>

        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <div className="achievement" key={achievement.label}>
              <b>{achievement.value}</b>
              <strong>{achievement.label}</strong>
              <span>{achievement.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section challenge-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">TAKE A BREAK</span>
            <h2>
              Vanguard <em>challenge.</em>
            </h2>
            <p className="section-description">
              Небольшой перерыв между соревнованиями.
            </p>
          </div>
        </div>

        <ChickenGame />
      </section>
    </>
  );
}
