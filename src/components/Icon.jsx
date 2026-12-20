import {
  PiUsersThreeDuotone, PiGraduationCapDuotone, PiHandHeartDuotone, PiChartLineUpDuotone,
  PiHandshakeDuotone, PiGlobeHemisphereWestDuotone, PiHeartFill, PiTrophyDuotone,
  PiArrowRightBold, PiPlayFill, PiCalendarBlank, PiCaretDownBold, PiListBold, PiXBold,
  PiEnvelopeSimpleDuotone, PiPhoneDuotone, PiMapPinDuotone, PiMagnifyingGlassBold, PiTargetDuotone, PiEyeDuotone,
  PiUserCircleDuotone, PiPlusBold, PiMinusBold, PiCheckCircleDuotone, PiLinkBold, PiClockDuotone, PiArrowLeftBold,
  PiBookOpenTextDuotone, PiHandshakeBold, PiUsersBold, PiGlobeHemisphereWestBold, PiSealCheckDuotone, PiVideoCameraDuotone,
} from 'react-icons/pi'
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa6'

// One place to change the icon set. Phosphor (react-icons/pi) + Font Awesome brands (react-icons/fa6).
const map = {
  users: PiUsersThreeDuotone, cap: PiGraduationCapDuotone, hand: PiHandHeartDuotone,
  chart: PiChartLineUpDuotone, handshake: PiHandshakeDuotone, globe: PiGlobeHemisphereWestDuotone,
  heart: PiHeartFill, trophy: PiTrophyDuotone, arrow: PiArrowRightBold, play: PiPlayFill,
  calendar: PiCalendarBlank, caret: PiCaretDownBold, menu: PiListBold, close: PiXBold,
  mail: PiEnvelopeSimpleDuotone, phone: PiPhoneDuotone, pin: PiMapPinDuotone, search: PiMagnifyingGlassBold,
  target: PiTargetDuotone, eye: PiEyeDuotone, user: PiUserCircleDuotone, plus: PiPlusBold, minus: PiMinusBold,
  check: PiCheckCircleDuotone, link: PiLinkBold, clock: PiClockDuotone, back: PiArrowLeftBold, book: PiBookOpenTextDuotone,
  seal: PiSealCheckDuotone, video: PiVideoCameraDuotone, members: PiUsersBold, world: PiGlobeHemisphereWestBold,
  facebook: FaFacebookF, instagram: FaInstagram, youtube: FaYoutube, linkedin: FaLinkedinIn,
}
export default function Icon({ name, size = '1em', ...rest }) {
  const C = map[name]
  return C ? <C size={size} aria-hidden="true" {...rest} /> : null
}
