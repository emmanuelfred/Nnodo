import { useMemo, useState } from 'react'
import { articles, categories, upcoming } from '../data/articles'
import { routes } from '../router'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import CtaBand from '../components/CtaBand'
import './NewsPage.css'

const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function ArticleCard({ a }) {
  return (
    <a className="card acard" href={routes.article(a.slug)}>
      <div className="acard__photo" style={{ backgroundImage: `url(${a.image})` }}><span>{a.category}</span></div>
      <div className="acard__body">
        <small><Icon name="calendar" size={14} />{a.dateLabel} · {a.readTime} min read</small>
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <b>Read more <Icon name="arrow" /></b>
      </div>
    </a>
  )
}

export default function NewsPage() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const sorted = useMemo(() => [...articles].sort((a, b) => b.date.localeCompare(a.date)), [])
  const featured = sorted[0]
  const list = useMemo(() => sorted.filter((a) => a.slug !== featured.slug && (cat === 'All' || a.category === cat) && (a.title + a.excerpt).toLowerCase().includes(q.toLowerCase())), [sorted, cat, q, featured])
  const count = (c) => (c === 'All' ? sorted.length - 1 : sorted.filter((a) => a.category === c && a.slug !== featured.slug).length)

  return (
    <>
      <PageHeader eyebrow="News & Updates" title="Stories From Our Community" lead="Events, programme updates, cultural highlights and announcements from chapters around the world." crumbs={[{ label: 'News & Updates' }]} />

      <section className="section section--cream news-feature">
        <div className="container">
          <a className="card feat" href={routes.article(featured.slug)}>
            <div className="feat__photo" style={{ backgroundImage: `url(${featured.image})` }}><span>Latest</span></div>
            <div className="feat__body">
              <p className="eyebrow">{featured.category}</p>
              <h2>{featured.title}</h2>
              <small><Icon name="calendar" size={15} />{featured.dateLabel} · {featured.readTime} min read</small>
              <p>{featured.excerpt}</p>
              <b className="btn btn--dark">Read the story <Icon name="arrow" /></b>
            </div>
          </a>
        </div>
      </section>

      <section className="section section--sand news-list">
        <div className="container news-layout">
          <div>
            <div className="news-tools">
              <div className="chips" role="tablist" aria-label="Filter by category">
                {categories.map((c) => (
                  <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'is-on' : ''}`} onClick={() => setCat(c)}>{c} <small>{count(c)}</small></button>
                ))}
              </div>
              <label className="search"><Icon name="search" size={16} /><input type="search" placeholder="Search stories" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search stories" /></label>
            </div>
            {list.length ? (
              <div className="agrid">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
            ) : (
              <p className="empty card">No stories match your search. Try another category or keyword.</p>
            )}
          </div>

          <aside className="side">
            <div className="card side__box">
              <h3><Icon name="calendar" size={22} />Coming Up</h3>
              <ul>{upcoming.map((u) => (<li key={u.title}><span>{u.tag}</span><b>{u.title}</b><small>{u.date}</small></li>))}</ul>
              <p className="notice">Sample dates — update in <code>articles.js</code>.</p>
            </div>
            <div className="side__box side__box--green">
              <h3>Stay in the loop</h3>
              <p>Get new stories and event details in your inbox.</p>
              <a className="btn btn--gold" href="#site-footer">Subscribe <Icon name="arrow" /></a>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title="Have a story to share?" text="Chapter news, member achievements and event photos are welcome." actions={[{ label: 'Send Us Your Story', href: routes.contact }]} />
    </>
  )
}
