import { img } from '../assets'
import './CornerBand.css'

// Decorative African-pattern corner. pos: tl | tr | bl | br
export default function CornerBand({ pos = 'bl', size }) {
  const src = pos === 'tl' || pos === 'bl' ? img.cornerTL : img.cornerBR
  return <img className={`corner corner--${pos}`} src={src} alt="" aria-hidden="true" style={size ? { width: size } : undefined} />
}
