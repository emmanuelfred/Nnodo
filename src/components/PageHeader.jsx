import { img } from '../assets'
import { routes } from '../router'
import CornerBand from './CornerBand'
import Icon from './Icon'
import './PageHeader.css'

export default function PageHeader({ eyebrow, title, lead, crumbs = [], children }) {
  return (
    <section className="phead" style={{ '--pat': `url(${img.patternBg})` }}>
      <CornerBand pos="tl" size="clamp(80px,12vw,150px)" />
      <CornerBand pos="br" size="clamp(80px,12vw,150px)" />
      <div className="container phead__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={routes.home}>Home</a>
          {crumbs.map((c) => (<span key={c.label}><Icon name="arrow" size={11} />{c.href ? <a href={c.href}>{c.label}</a> : <b aria-current="page">{c.label}</b>}</span>))}
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="phead__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
