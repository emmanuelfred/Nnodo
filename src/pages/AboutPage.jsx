import { img } from '../assets'
import { stats, programs } from '../data/content'
import { routes } from '../router'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import Icon from '../components/Icon'
import useCountUp from '../hooks/useCountUp'
import './AboutPage.css'

const values = [
  { icon: 'users', title: 'Community Unity', text: 'One family across every border. We stand with each other at home and abroad.' },
  { icon: 'cap', title: 'Education', text: 'We invest in learning and skills because knowledge lifts whole families.' },
  { icon: 'hand', title: 'Service & Welfare', text: 'We show up for members and communities in times of need.' },
  { icon: 'chart', title: 'Development', text: 'We connect diaspora resources to homeland projects that last.' },
  { icon: 'handshake', title: 'Cultural Heritage', text: 'Our language, traditions and identity are passed on to every generation.' },
]

const team = [
  { role: 'President' }, { role: 'Vice President' }, { role: 'General Secretary' },
  { role: 'Treasurer' }, { role: 'Welfare Director' }, { role: 'Publicity Secretary' },
]

function Stat({ s }) {
  const [ref, val] = useCountUp(s.value ?? 0)
  return (
    <div className="astat"><Icon name={s.icon} size={34} />
      <b ref={ref}>{s.text ?? `${val}${s.suffix}`}</b><small>{s.label}</small></div>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="Our Roots. Our Strength. Our Future." lead="A global community of Izhi (Izzi) sons and daughters united to preserve our heritage, empower our people and build a brighter future at home and abroad." crumbs={[{ label: 'About Us' }]} />

      <section className="section section--cream">
        <div className="container astory">
          <div className="astory__photo"><img src={img.gathering} alt="Members of the Izhi community laughing together in traditional attire" /></div>
          <div className="astory__copy">
            <p className="eyebrow">Who We Are</p>
            <h2>Building a United, Empowered &amp; Connected Igbo Community</h2>
            <p>Izhi Nnodo In Diaspora is a registered NGO dedicated to strengthening the bond between the Izhi (Izzi) people at home and abroad through advocacy, support and development initiatives.</p>
            <p>Wherever life has taken us, we stay connected through chapters in cities across the world. Together we run programmes in education, health and welfare, community development and cultural preservation.</p>
            <ul className="ticks">
              <li><Icon name="check" size={20} />Chapters across five continents</li>
              <li><Icon name="check" size={20} />Programmes that serve people at home and abroad</li>
              <li><Icon name="check" size={20} />Open to every Izhi son and daughter</li>
            </ul>
            <div className="astory__cta"><a className="btn btn--gold" href={routes.network}>Find Your Chapter <Icon name="arrow" /></a><a className="btn btn--dark" href={routes.contact}>Talk to Us</a></div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container mv">
          <article className="card mv__card"><span className="mv__icon"><Icon name="target" size={34} /></span><h3>Our Mission</h3><p>To unite Izhi sons and daughters worldwide, preserve our heritage, empower our people and drive development at home and abroad.</p></article>
          <article className="card mv__card"><span className="mv__icon"><Icon name="eye" size={34} /></span><h3>Our Vision</h3><p>A strong, connected and thriving Izhi community that stands together wherever we are and leaves a lasting legacy for generations to come.</p></article>
        </div>
      </section>

      <section className="section section--green values">
        <div className="container">
          <header className="section__head"><p className="eyebrow">What Guides Us</p><h2>Our Core Values</h2><p>Five pillars shape everything we do.</p></header>
          <ul className="values__grid">
            {values.map((v) => (<li key={v.title}><span><Icon name={v.icon} size={34} /></span><h3>{v.title}</h3><p>{v.text}</p></li>))}
          </ul>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <header className="section__head"><p className="eyebrow">What We Do</p><h2>Creating Real Change At Home and Abroad</h2><p>Four programme areas turn our shared values into action.</p></header>
          <div className="focus">
            {programs.map((p) => (
              <a className="card focus__card" href="#programs" key={p.title.join()}>
                <img src={p.image} alt={p.alt} loading="lazy" />
                <div><h3>{p.title.join(' ')}</h3><p>{p.text}</p></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="astats">
        <div className="container"><div className="astats__grid">{stats.map((s) => <Stat key={s.label} s={s} />)}</div></div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <header className="section__head"><p className="eyebrow">Leadership</p><h2>The People Behind the Work</h2><p>Our executive team serves volunteers from across the network.</p></header>
          <ul className="team">
            {team.map((t) => (
              <li className="card team__card" key={t.role}><span className="team__avatar"><Icon name="user" size={64} /></span><h3>{t.role}</h3><p className="muted">Name to be added</p></li>
            ))}
          </ul>
          <p className="notice team__note">Placeholder: add real names and photos in <code>AboutPage.jsx</code>.</p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <header className="section__head"><p className="eyebrow">Get Involved</p><h2>There Is a Place for You</h2></header>
          <div className="ways">
            <a className="card way" href={routes.network}><Icon name="members" size={30} /><h3>Join a Chapter</h3><p>Connect with Izhi people in your city.</p><span>Browse chapters <Icon name="arrow" /></span></a>
            <a className="card way" href={routes.contact}><Icon name="handshake" size={30} /><h3>Volunteer or Partner</h3><p>Offer your time, skills or organisation.</p><span>Get in touch <Icon name="arrow" /></span></a>
            <a className="card way" href="#donate"><Icon name="hand" size={30} /><h3>Give Support</h3><p>Help fund scholarships, welfare and community projects.</p><span>Donate <Icon name="arrow" /></span></a>
          </div>
        </div>
      </section>

      <CtaBand title="Together, we build a stronger Igbo community." text="Join thousands of Izhi sons and daughters connecting roots across continents." actions={[{ label: 'Join the Network', href: routes.network }, { label: 'Read Our News', href: routes.news, variant: 'dark' }]} />
    </>
  )
}
