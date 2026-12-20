import { useState } from 'react'
import { img } from '../assets'
import { footerLinks, site } from '../data/content'
import CornerBand from './CornerBand'
import { routes } from '../router'
import Icon from './Icon'
import './Footer.css'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const submit = (e) => {
    e.preventDefault()
    // TODO: connect to your newsletter provider (Mailchimp, Brevo, etc.)
    setMsg(/^\S+@\S+\.\S+$/.test(email.trim()) ? 'Thank you! You are on our list.' : 'Please enter a valid email address.')
  }
  return (
    <footer className="footer" id="site-footer">
      <CornerBand pos="bl" size="clamp(60px,8vw,110px)" />
      <CornerBand pos="br" size="clamp(60px,8vw,110px)" />
      <div className="container footer__grid">
        <a className="brand footer__brand" href={routes.home}>
          <img src={img.logo} alt="" width="72" height="72" />
          <span className="brand__text"><b>Izhi Nnodo<br />In Diaspora</b><small>{site.tagline}</small></span>
        </a>
        {Object.entries(footerLinks).map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h4>{title}</h4>
            <ul>{links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </nav>
        ))}
        <div className="footer__news">
          <h4>Stay Connected</h4>
          <p>Subscribe to our newsletter for updates and news.</p>
          <form onSubmit={submit} noValidate>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" aria-label="Email address" />
            <button type="submit">Subscribe</button>
          </form>
          <p className="footer__msg" role="status">{msg}</p>
          <div className="footer__social">
            {[['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['linkedin', 'LinkedIn']].map(([i, l]) => (
              <a key={i} href={routes.contact} aria-label={l}><Icon name={i} size={16} /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="footer__copy">© 2026 {site.name}. All Rights Reserved.</p>
    </footer>
  )
}
