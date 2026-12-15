
import Link from "next/link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${basePath}${path}`;

const history = [
  {
    number: "01",
    date: "22 JULY 2026",
    title: "Начало нового пути.",
    text: "После завершения предыдущего командного этапа мы решили не останавливаться. Так началась история самостоятельной организации Vanguard.",
  },
  {
    number: "02",
    date: "30 JULY 2026",
    title: "Возвращение.",
    text: "Появился первый шаг к возрождению проекта. Мы начали собирать людей, готовых двигаться к общей цели и строить нечто большее, чем просто команду.",
  },
  {
    number: "03",
    date: "02 AUGUST 2026",
    title: "Формирование Vanguard.",
    text: "Началась организационная работа: появились первые документы, правила и два состава. Vanguard начал превращаться в полноценную киберспортивную организацию.",
  },
  {
    number: "04",
    date: "A NEW STRUCTURE",
    title: "Больше, чем один состав.",
    text: "Организация развивалась. Постепенно сформировалась система из четырёх направлений: Main, Academy, Junior и United.",
  },
  {
    number: "05",
    date: "04 DECEMBER 2026",
    title: "Первый большой результат.",
    text: "Vanguard Academy стала чемпионом EGX, одержав победу в финале со счётом 3:0. Это один из важных этапов нашего пути.",
  },
];

const destinations = [
  {
    number: "01",
    title: "Главная",
    description: "Последние события, результаты и новости организации.",
    href: "/home/",
  },
  {
    number: "02",
    title: "Организация",
    description: "Информация о Vanguard, принципах и истории.",
    href: "/about/",
  },
  {
    number: "03",
    title: "Составы",
    description: "Main, Academy, Junior и United.",
    href: "/rosters/",
  },
  {
    number: "04",
    title: "Соревнования",
    description: "Матчи, турниры, лиги и результаты выступлений.",
    href: "/matches/",
  },
];

export default function IntroPage() {
  return (
    <div className="intro-page">
      <section className="intro-opening">
        <div className="intro-opening-glow" />

        <div className="intro-opening-content">
          <span className="intro-overline">
            INDEPENDENT ESPORTS ORGANIZATION
          </span>

          <img
            className="intro-hawk"
            src={assetPath("/hawk.png")}
            alt="Vanguard Esports Hawk"
          />

          <h1>
            VANGUARD
            <span>ESPORTS</span>
          </h1>

          <p className="intro-opening-motto">
            MORE THAN A TEAM.
          </p>

          <a href="#history" className="intro-scroll">
            <span>SCROLL TO DISCOVER</span>
            <span className="intro-scroll-line" />
            <span>↓</span>
          </a>
        </div>

        <div className="intro-corner-logo">
          <img src={assetPath("/vt.png")} alt="Vanguard VT" />
        </div>

        <span className="intro-side-label">
          EST. 2026 — VANGUARD ESPORTS
        </span>
      </section>

      <section className="intro-manifesto" id="history">
        <div className="intro-section-heading">
          <span className="intro-overline">OUR STORY / 2026</span>
          <h2
            style={{
              maxWidth: "100%",
              fontSize: "clamp(38px, 7.2vw, 105px)",
              letterSpacing: "-0.045em",
              lineHeight: 0.98,
              overflowWrap: "break-word",
            }}
          >
            КАЖДЫЙ ПУТЬ
            <br />
            <span>С ЧЕГО-ТО</span>
            <br />
            <span>НАЧИНАЕТСЯ.</span>
          </h2>
        </div>

        <div className="intro-manifesto-text">
          <p>
            Vanguard Esports — независимая киберспортивная организация,
            созданная вокруг общей цели, командной работы и стремления
            к развитию.
          </p>

          <p>
            Для нас это не просто набор игроков под одним названием.
            Это люди, ответственность, дисциплина и желание становиться
            сильнее вместе.
          </p>
        </div>
      </section>

      <section className="intro-timeline">
        <div className="intro-timeline-heading">
          <span className="intro-overline">THE BEGINNING</span>
          <h2>НАШ ПУТЬ.</h2>
          <p>История Vanguard складывается из решений, людей и результатов.</p>
        </div>

        <div className="intro-timeline-list">
          {history.map((item) => (
            <article className="intro-history-item" key={item.number}>
              <div className="intro-history-index">
                {item.number}
              </div>

              <div className="intro-history-content">
                <span className="intro-history-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>

              <span className="intro-history-mark">V</span>
            </article>
          ))}
        </div>
      </section>

      <section className="intro-values">
        <span className="intro-overline">MORE THAN A TEAM</span>

        <h2>
          НЕ ПРОСТО
          <br />
          СОСТАВЫ.
          <br />
          <span>ЕДИНАЯ ЦЕЛЬ.</span>
        </h2>

        <p>
          Мы продолжаем строить Vanguard — организацию, в которой
          каждый этап имеет значение, а каждый результат становится
          частью общей истории.
        </p>

        <div className="intro-values-signature">
          <img src={assetPath("/vt.png")} alt="VT" />
          <span>VANGUARD ESPORTS</span>
        </div>
      </section>

      <section className="intro-social">
        <span className="intro-overline">STAY CONNECTED</span>

        <h2
          style={{
            maxWidth: "100%",
            fontSize: "clamp(38px, 7.5vw, 110px)",
            letterSpacing: "-0.045em",
            lineHeight: 0.98,
            overflowWrap: "break-word",
          }}
        >
          ОСТАВАЙТЕСЬ
          <br />
          С НАМИ.
        </h2>

        <p>
          Следите за развитием Vanguard, новостями составов
          и нашими выступлениями.
        </p>

        <Link href="/contacts/" className="intro-social-link">
          СВЯЗАТЬСЯ С VANGUARD <span>↗</span>
        </Link>
      </section>

      <section className="intro-destinations">
        <div className="intro-destinations-heading">
          <span className="intro-overline">WELCOME TO VANGUARD</span>
          <h2>
            ТЕПЕРЬ
            <br />
            <span>ТВОЙ ВЫБОР.</span>
          </h2>
          <p>
            Познакомьтесь с организацией поближе.
            Выберите раздел, который хотите открыть.
          </p>
        </div>

        <div className="intro-destination-grid">
          {destinations.map((destination) => (
            <Link
              href={destination.href}
              className="intro-destination"
              key={destination.number}
            >
              <span>{destination.number}</span>
              <h3>{destination.title}</h3>
              <p>{destination.description}</p>
              <b>ОТКРЫТЬ РАЗДЕЛ ↗</b>
            </Link>
          ))}
        </div>

        <div className="intro-final-mark">
          <img src={assetPath("/vt.png")} alt="Vanguard VT" />
          <span>MORE THAN A TEAM.</span>
        </div>
      </section>
    </div>
  );
}
