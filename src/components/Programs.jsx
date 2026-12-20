import { programs } from '../data/content'
import Button from './Button'
import CornerBand from './CornerBand'
import './Programs.css'

export default function Programs() {
  return (
    <section className="programs" id="programs">
      <CornerBand pos="tr" size="clamp(70px,9vw,120px)" />
      <div className="container programs__grid">
        <div className="programs__intro">
          <p className="eyebrow">Our Programs</p>
          <h2>Creating Real Change<br />At Home and Abroad</h2>
          <p>We run impactful programs that empower individuals, strengthen families, and move our communities forward.</p>
          <a className="programs__more" href="#programs">Explore All Programs <span aria-hidden>→</span></a>
        </div>
        {programs.map((p) => (
          <a className="pcard" href="#programs" key={p.title.join()}>
            <img src={p.image} alt={p.alt} loading="lazy" />
            <div><b>{p.title[0]}<br />{p.title[1]}</b><small>{p.text}</small></div>
          </a>
        ))}
      </div>
    </section>
  )
}
