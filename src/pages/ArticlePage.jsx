import { useState } from 'react'
import { articles } from '../data/articles'
import { routes } from '../router'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import { ArticleCard } from './NewsPage'
import './ArticlePage.css'

export default function ArticlePage({ slug }) {
  const [copied, setCopied] = useState(false)
  const a = articles.find((x) => x.slug === slug)

  if (!a) {
    return (
      <>
        <PageHeader title="Story not found" lead="That story may have moved." crumbs={[{ label: 'News & Updates', href: routes.news }, { label: 'Not found' }]} />
        <section className="section section--cream"><div className="container" style={{ textAlign: 'center' }}><a className="btn btn--dark" href={routes.news}><Icon name="back" /> Back to all news</a></div></section>
      </>
    )
  }

  const related = articles.filter((x) => x.slug !== a.slug && x.category === a.category).concat(articles.filter((x) => x.slug !== a.slug && x.category !== a.category)).slice(0, 3)
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard unavailable */ }
  }

  return (
    <>
      <PageHeader eyebrow={a.category} title={a.title} crumbs={[{ label: 'News & Updates', href: routes.news }, { label: a.category }]}>
        <p className="meta"><span><Icon name="calendar" size={15} />{a.dateLabel}</span><span><Icon name="clock" size={15} />{a.readTime} min read</span></p>
      </PageHeader>

      <section className="section section--cream">
        <div className="container article">
          <img className="article__hero" src={a.image} alt="" />
          <div className="article__body">
            <p className="lead">{a.excerpt}</p>
            {a.body.map((p, i) => <p key={i}>{p}</p>)}
            <p className="notice">Sample article text — replace with your real story in <code>src/data/articles.js</code>.</p>
            <div className="article__foot">
              <a className="btn btn--dark" href={routes.news}><Icon name="back" /> All news</a>
              <button className="btn btn--outline-dark" onClick={copy}><Icon name="link" /> {copied ? 'Link copied' : 'Copy link'}</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <header className="section__head"><p className="eyebrow">Keep Reading</p><h2>More From the Community</h2></header>
          <div className="related">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
        </div>
      </section>
    </>
  )
}
