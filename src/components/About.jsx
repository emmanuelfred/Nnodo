import { useState } from 'react'
import { img } from '../assets'
import { stats } from '../data/content'
import useCountUp from '../hooks/useCountUp'
import Button from './Button'
import { routes } from '../router'
import Icon from './Icon'
import './About.css'

function Stat({ s }) {
  const [ref, val] = useCountUp(s.value ?? 0)
  return (
    <div className="stat">
      <Icon name={s.icon} size={32} />
      <b ref={ref} className={s.text ? 'stat__text' : ''}>{s.text ?? `${val}${s.suffix}`}</b>
      <small>{s.label}</small>
    </div>
  )
}

export default function About() {
  const [note, setNote] = useState(false)
  return (
    <section className="about" id="about">
      <div className="container about__grid">
        <div className="story" style={{ backgroundImage: `url(${img.story})` }}>
          <button className="story__play" aria-label="Play our story" onClick={() => setNote(!note)}><Icon name="play" size={28} /></button>
          <p className={`story__note ${note ? 'is-open' : ''}`}>Our story film is coming soon. Meanwhile, learn about our mission or join the network.</p>
        </div>

        <div className="about__copy">
          <p className="eyebrow">About Us</p>
          <h2>Building a United, Empowered &amp; Connected Igbo Community</h2>
          <p>Izhi Nnodo In Diaspora is a registered NGO dedicated to strengthening the bond between the Izhi (Izzi) people at home and abroad through advocacy, support, and development initiatives.</p>
          <Button href={routes.about} variant="dark">Discover Our Story</Button>
        </div>

        <div className="impact" id="impact">
          <h3>Our Impact</h3>
          <div className="stats">{stats.map((s) => <Stat key={s.label} s={s} />)}</div>
          <blockquote>“Together, we build a stronger Igbo community, wherever we are.”</blockquote>
        </div>
      </div>
    </section>
  )
}
