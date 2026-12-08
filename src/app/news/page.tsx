import SectionTitle from "@/components/SectionTitle";
import { news } from "@/data/site";
export default function News() { return <div className="page-wrap"><SectionTitle eyebrow="MEDIA CENTER" title="Новости." text="Официальные обновления Vanguard Esports."/><div className="news-grid page-news">{news.map(n=><article className="news-card" key={n.title}><span className="eyebrow">{n.tag} / {n.date}</span><h3>{n.title}</h3><p>{n.body}</p></article>)}</div></div>; }
