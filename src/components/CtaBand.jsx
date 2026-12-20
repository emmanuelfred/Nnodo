import Button from './Button'
import './CtaBand.css'

export default function CtaBand({ title, text, actions }) {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="cta__actions">{actions.map((a) => <Button key={a.label} href={a.href} variant={a.variant || 'gold'}>{a.label}</Button>)}</div>
      </div>
    </section>
  )
}
