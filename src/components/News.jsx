import { news } from '../data/content'
import Button from './Button'
import { routes } from '../router'
import CornerBand from './CornerBand'
import Icon from './Icon'
import './News.css'

export default function News() {
  return (
    <section className="news" id="news">
      <CornerBand pos="bl" size="clamp(60px,8vw,110px)" />
      <div className="container news__grid">
        <div className="news__intro">
          <p className="eyebrow">Latest News &amp; Events</p>
          <h2>Stay Up to Date</h2>
          <p>Get the latest updates, upcoming events, announcements, and stories from our community.</p>
          <Button href={routes.news} variant="outline">View All News</Button>
        </div>
        {news.map((n) => (
          <a className="ncard" href={n.href} key={n.title}>
            <div className="ncard__photo" style={{ backgroundImage: `url(${n.image})` }}><span>{n.tag}</span></div>
            <div className="ncard__body"><b>{n.title}</b><small><Icon name="calendar" size={15} />{n.date}</small></div>
          </a>
        ))}
        <aside className="support" id="donate">
          <Icon name="hand" size={40} />
          <h3>Support Our<br />Community</h3>
          <p>Your contribution helps us empower people, preserve our heritage, and build stronger communities.</p>
          <Button href="#donate">Donate Now</Button>
        </aside>
      </div>
    </section>
  )
}
