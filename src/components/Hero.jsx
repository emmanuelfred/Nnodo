import { img } from '../assets'
import Button from './Button'
import { routes } from '../router'
import CornerBand from './CornerBand'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home" style={{ '--hero': `url(${img.hero})` }}>
      <CornerBand pos="bl" />
      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow">Our Roots. Our Strength. Our Future.</p>
        <h1 className="hero__title">Izhi Nnodo<span>In Diaspora</span></h1>
        <h2 className="hero__sub">Connecting Roots Across Continents</h2>
        <p className="hero__lead">A global Igbo (Izhi/Izzi) community uniting sons and daughters of Izhi worldwide to preserve our heritage, empower our people, and build a brighter future at home and abroad.</p>
        <div className="hero__cta">
          <Button href={routes.network}>Get Involved</Button>
          <Button href={routes.about} variant="outline">Learn More</Button>
        </div>
      </div>
    </section>
  )
}
