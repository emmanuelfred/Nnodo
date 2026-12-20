import Icon from './Icon'
import './Button.css'

export default function Button({ href = '#', variant = 'gold', arrow = true, children, ...rest }) {
  return (
    <a className={`btn btn--${variant}`} href={href} {...rest}>
      {children}{arrow && <Icon name="arrow" />}
    </a>
  )
}
