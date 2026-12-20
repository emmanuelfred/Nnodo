import { pillars } from '../data/content'
import Icon from './Icon'
import './Pillars.css'

export default function Pillars() {
  return (
    <div className="container pillars-wrap">
      <ul className="pillars">
        {pillars.map((p) => (
          <li key={p.icon}>
            <Icon name={p.icon} size={42} />
            <span>{p.label[0]}<br />{p.label[1]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
