import { chapters } from '../data/content'
import Button from './Button'
import { routes } from '../router'
import './Chapters.css'

export default function Chapters() {
  return (
    <section className="chapters" id="chapters">
      <div className="container chapters__row">
        <h3>Our Chapters<br />Around the World</h3>
        <ul className="chapters__list">
          {chapters.map((c) => (
            <li key={c.name}><a href={routes.network}><img src={c.image} alt="" width="44" height="44" /><span>{c.name}</span></a></li>
          ))}
        </ul>
        <Button href={routes.network} variant="dark">View All Chapters</Button>
      </div>
    </section>
  )
}
