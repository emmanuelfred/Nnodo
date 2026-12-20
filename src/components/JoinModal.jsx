import { useEffect, useRef, useState } from 'react'
import { chapters, chapterName } from '../data/chapters'
import Icon from './Icon'
import './JoinModal.css'

const blank = (chapter) => ({ name: '', email: '', phone: '', chapter: chapter || '', community: '', profession: '', listed: true, agree: false })

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.chapter) e.chapter = 'Please choose a chapter.'
  if (!v.agree) e.agree = 'Please confirm to continue.'
  return e
}

export default function JoinModal({ chapterId, onClose }) {
  const [v, setV] = useState(() => blank(chapterId))
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const box = useRef(null)
  const chosen = chapters.find((c) => c.id === v.chapter)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  useEffect(() => {
    const prev = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    box.current?.querySelector('input,select')?.focus()
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') { // keep focus inside the dialog
        const f = [...box.current.querySelectorAll('button,input,select,textarea,a[href]')].filter((el) => !el.disabled)
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prevOverflow; prev?.focus?.() }
  }, [onClose])

  const submit = (e) => {
    e.preventDefault()
    const er = validate(v)
    setErrors(er)
    if (Object.keys(er).length) { box.current.querySelector(`[data-f="${Object.keys(er)[0]}"]`)?.focus(); return }
    // TODO: POST `v` to your membership API. Nothing is stored in this demo.
    setDone(true)
  }

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__box" role="dialog" aria-modal="true" aria-labelledby="join-title" ref={box}>
        <button className="modal__close" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        {done ? (
          <div className="success" role="status">
            <Icon name="check" size={68} />
            <h3 id="join-title">Request sent!</h3>
            <p>Thank you, {v.name.split(' ')[0]}. The <b>{chosen && chapterName(chosen)}</b> leadership will contact you at {v.email} to welcome you.</p>
            <button className="btn btn--gold" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="eyebrow">Join the network</p>
            <h2 id="join-title">{chosen ? `Join the ${chapterName(chosen)}` : 'Join a Chapter'}</h2>
            <p className="modal__lead">Tell us a little about yourself and the chapter will welcome you.</p>

            <div className="field"><label htmlFor="j-chapter">Chapter <i>*</i></label>
              <select id="j-chapter" data-f="chapter" className="input" value={v.chapter} onChange={set('chapter')} aria-invalid={!!errors.chapter}>
                <option value="">Select a chapter…</option>
                {chapters.map((c) => <option key={c.id} value={c.id}>{chapterName(c)} — {c.country}</option>)}
              </select><span className="err">{errors.chapter}</span></div>
            <div className="form-row">
              <div className="field"><label htmlFor="j-name">Full name <i>*</i></label>
                <input id="j-name" data-f="name" className="input" value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} /><span className="err">{errors.name}</span></div>
              <div className="field"><label htmlFor="j-email">Email <i>*</i></label>
                <input id="j-email" data-f="email" type="email" className="input" value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} /><span className="err">{errors.email}</span></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="j-phone">Phone (optional)</label>
                <input id="j-phone" type="tel" className="input" value={v.phone} onChange={set('phone')} autoComplete="tel" /></div>
              <div className="field"><label htmlFor="j-prof">Profession (optional)</label>
                <input id="j-prof" className="input" value={v.profession} onChange={set('profession')} /></div>
            </div>
            <div className="field"><label htmlFor="j-comm">Home community in Izhi land (optional)</label>
              <input id="j-comm" className="input" value={v.community} onChange={set('community')} /></div>
            <label className="check"><input type="checkbox" checked={v.listed} onChange={set('listed')} />Show my name and profession in the members directory.</label>
            <label className="check"><input data-f="agree" type="checkbox" checked={v.agree} onChange={set('agree')} aria-invalid={!!errors.agree} />I agree that the chapter may contact me about membership.</label>
            {errors.agree && <span className="err" style={{ display: 'block', marginTop: -10, marginBottom: 12 }}>{errors.agree}</span>}
            <button className="btn btn--gold" type="submit">Send Join Request <Icon name="arrow" /></button>
          </form>
        )}
      </div>
    </div>
  )
}
