import { useEffect, useState } from 'react'
import { img } from '../assets'
import { navLinks, site } from '../data/content'
import useActiveSection from '../hooks/useActiveSection'
import { useRoute, routes } from '../router'
import Icon from './Icon'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { page } = useRoute()
  const sectionActive = useActiveSection(['home', 'programs', 'impact'], page)
  const active = page === 'article' ? 'news' : page === 'home' ? sectionActive : page
  const solid = scrolled || page !== 'home'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const close = (e) => { if (!e.target.closest('.dd')) setDd(false) }
    document.addEventListener('click', close)
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('click', close) }
  }, [])

  const go = () => { setOpen(false); setDd(false) }

  return (
    <header className={`header ${solid ? 'header--solid' : ''}`}>
      <div className="header__inner">
        <a className="brand" href={routes.home} onClick={go}>
          <img src={img.logo} alt={`${site.name} logo`} width="62" height="62" />
          <span className="brand__text"><b>Izhi Nnodo<br />In Diaspora</b><small>{site.tagline}</small></span>
        </a>

        <button className="header__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {navLinks.map((l) => l.children ? (
            <div key={l.id} className={`dd ${dd ? 'dd--open' : ''}`}>
              <button className={`nav__link ${active === l.id ? 'is-active' : ''}`} aria-haspopup="true" aria-expanded={dd} onClick={() => setDd(!dd)}>
                {l.label} <Icon name="caret" size={12} />
              </button>
              <div className="dd__menu">{l.children.map((c) => <a key={c.label} href={c.href} onClick={go}>{c.label}</a>)}</div>
            </div>
          ) : (
            <a key={l.id} className={`nav__link ${active === l.id ? 'is-active' : ''}`} href={l.href} onClick={go}>{l.label}</a>
          ))}
          <a className="nav__donate" href="#donate" onClick={go}>Donate <Icon name="heart" /></a>
        </nav>
      </div>
    </header>
  )
}
