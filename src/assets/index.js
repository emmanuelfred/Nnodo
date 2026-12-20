// Central image registry — swap files here (or in /assets) and every component updates.
import logo from './brand/logo.webp'
import hero from './hero/hero.jpg'
import story from './sections/story.jpg'
import networkPeople from './sections/network-people.jpg'
import gathering from './sections/community-gathering.jpg'
import worldMap from './sections/world-map-gold.png'
import patternBg from './patterns/green-pattern-bg.jpg'
import cornerTL from './patterns/corner-tl.png'
import cornerBR from './patterns/corner-br.png'
import progEducation from './programs/education.jpg'
import progHealth from './programs/health.jpg'
import progCommunity from './programs/community.jpg'
import progCulture from './programs/culture.jpg'
import newsEvent from './news/event.jpg'
import newsCulture from './news/culture.jpg'
import chNA from './chapters/north-america.png'
import chEU from './chapters/europe.png'
import chAF from './chapters/africa.png'
import chOC from './chapters/oceania.png'
import chAS from './chapters/asia.png'
import chSA from './chapters/south-america.png'

export const img = {
  logo, hero, story, networkPeople, gathering, worldMap, patternBg, cornerTL, cornerBR,
  programs: { education: progEducation, health: progHealth, community: progCommunity, culture: progCulture },
  news: { event: newsEvent, education: progEducation, culture: newsCulture },
  chapters: { na: chNA, eu: chEU, af: chAF, oc: chOC, as: chAS, sa: chSA },
}
