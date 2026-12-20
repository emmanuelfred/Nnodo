import { useState } from 'react'
import { contactInfo, faqs } from '../data/contact'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import './ContactPage.css'

const subjects = ['General enquiry', 'Membership', 'Partnership', 'Volunteering', 'Start a chapter', 'Media']
const empty = { name: '', email: '', phone: '', subject: subjects[0], message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Please write at least a short message (10+ characters).'
  return e
}

export default function ContactPage() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState(0)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = validate(v)
    setErrors(er)
    if (Object.keys(er).length) { document.getElementById(`c-${Object.keys(er)[0]}`)?.focus(); return }
    // TODO: send `v` to your backend / form service (Formspree, Netlify Forms, your API…)
    setSent(true)
  }

  const info = [
    { icon: 'mail', label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: 'phone', label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
    { icon: 'pin', label: 'Head office', value: contactInfo.address },
    { icon: 'clock', label: 'Office hours', value: contactInfo.hours },
  ]

  return (
    <>
      <PageHeader eyebrow="Contact" title="We’d Love to Hear From You" lead="Questions, ideas, partnerships or help finding a chapter — send us a message and the team will reply." crumbs={[{ label: 'Contact Us' }]} />

      <section className="section section--cream">
        <div className="container contact">
          <aside className="contact__info">
            <h2>Get in touch</h2>
            <p>Reach the team directly or use the form. We usually reply within a few working days.</p>
            <ul>
              {info.map((i) => (
                <li key={i.label}><span><Icon name={i.icon} size={26} /></span>
                  <div><small>{i.label}</small>{i.href ? <a href={i.href}>{i.value}</a> : <b>{i.value}</b>}</div></li>
              ))}
            </ul>
            <p className="notice">Placeholder details — update them in <code>src/data/contact.js</code>.</p>
          </aside>

          <div className="card contact__form">
            {sent ? (
              <div className="success" role="status">
                <Icon name="check" size={64} />
                <h3>Message sent</h3>
                <p>Thank you, {v.name.split(' ')[0]}. We’ve received your message and will reply to {v.email}.</p>
                <button className="btn btn--dark" onClick={() => { setV(empty); setSent(false) }}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2>Send us a message</h2>
                <div className="form-row">
                  <div className="field"><label htmlFor="c-name">Full name <i>*</i></label>
                    <input id="c-name" className="input" value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby="e-name" />
                    <span id="e-name" className="err">{errors.name}</span></div>
                  <div className="field"><label htmlFor="c-email">Email <i>*</i></label>
                    <input id="c-email" type="email" className="input" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby="e-email" />
                    <span id="e-email" className="err">{errors.email}</span></div>
                </div>
                <div className="form-row">
                  <div className="field"><label htmlFor="c-phone">Phone (optional)</label>
                    <input id="c-phone" type="tel" className="input" value={v.phone} onChange={set('phone')} autoComplete="tel" /></div>
                  <div className="field"><label htmlFor="c-subject">Subject</label>
                    <select id="c-subject" className="input" value={v.subject} onChange={set('subject')}>{subjects.map((s) => <option key={s}>{s}</option>)}</select></div>
                </div>
                <div className="field"><label htmlFor="c-message">Message <i>*</i></label>
                  <textarea id="c-message" className="input" value={v.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby="e-message" />
                  <span id="e-message" className="err">{errors.message}</span></div>
                <button className="btn btn--gold" type="submit">Send Message <Icon name="arrow" /></button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container faq">
          <header className="section__head"><p className="eyebrow">FAQ</p><h2>Frequently Asked Questions</h2></header>
          <ul>
            {faqs.map((f, i) => (
              <li key={f.q} className={`card faq__item ${open === i ? 'is-open' : ''}`}>
                <h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<Icon name={open === i ? 'minus' : 'plus'} size={18} /></button></h3>
                <div id={`faq-${i}`} role="region" hidden={open !== i}><p>{f.a}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
