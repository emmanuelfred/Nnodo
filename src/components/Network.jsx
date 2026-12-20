import { img } from '../assets'
import Button from './Button'
import { routes } from '../router'
import Icon from './Icon'
import './Network.css'

export default function Network() {
  return (
    <section className="network" id="network">
      <div className="network__grid">
        <div className="network__photo" style={{ backgroundImage: `url(${img.networkPeople})` }}>
          <div className="network__chip"><Icon name="users" size={34} /><span>Join a growing network of Izhi sons and daughters around the world.</span></div>
        </div>
        <div className="network__body">
          <div className="network__copy">
            <p className="eyebrow">Diaspora Network</p>
            <h2>Connect With Izhi People Worldwide</h2>
            <p>Find your chapter, expand your network, and stay connected with our global community.</p>
            <Button href={routes.network}>Join the Network</Button>
          </div>
          <img className="network__map" src={img.worldMap} alt="Golden world map showing connections between Izhi communities" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
