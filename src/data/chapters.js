import { img } from '../assets'

// SAMPLE DATA — replace with your real chapters (or load from an API).
export const regions = [
  { id: 'na', label: 'North America', image: img.chapters.na },
  { id: 'eu', label: 'Europe', image: img.chapters.eu },
  { id: 'af', label: 'Africa', image: img.chapters.af },
  { id: 'oc', label: 'Oceania', image: img.chapters.oc },
  { id: 'as', label: 'Asia', image: img.chapters.as },
  { id: 'sa', label: 'South America', image: img.chapters.sa },
]

export const chapters = [
  { id: 'houston', city: 'Houston', country: 'United States', region: 'na', members: 142, meets: '1st Saturday, monthly', mode: 'In person' },
  { id: 'atlanta', city: 'Atlanta', country: 'United States', region: 'na', members: 118, meets: '2nd Sunday, monthly', mode: 'In person' },
  { id: 'new-york', city: 'New York / New Jersey', country: 'United States', region: 'na', members: 97, meets: '3rd Saturday, monthly', mode: 'Hybrid' },
  { id: 'toronto', city: 'Toronto', country: 'Canada', region: 'na', members: 64, meets: 'Last Sunday, monthly', mode: 'Hybrid' },
  { id: 'london', city: 'London', country: 'United Kingdom', region: 'eu', members: 126, meets: '2nd Saturday, monthly', mode: 'In person' },
  { id: 'manchester', city: 'Manchester', country: 'United Kingdom', region: 'eu', members: 58, meets: '4th Saturday, monthly', mode: 'Hybrid' },
  { id: 'berlin', city: 'Berlin', country: 'Germany', region: 'eu', members: 31, meets: 'Quarterly', mode: 'Hybrid' },
  { id: 'abakaliki', city: 'Abakaliki', country: 'Nigeria', region: 'af', members: 210, meets: '1st Sunday, monthly', mode: 'In person' },
  { id: 'lagos', city: 'Lagos', country: 'Nigeria', region: 'af', members: 174, meets: '2nd Saturday, monthly', mode: 'In person' },
  { id: 'abuja', city: 'Abuja', country: 'Nigeria', region: 'af', members: 133, meets: '3rd Sunday, monthly', mode: 'In person' },
  { id: 'sydney', city: 'Sydney', country: 'Australia', region: 'oc', members: 47, meets: 'Quarterly', mode: 'Hybrid' },
  { id: 'dubai', city: 'Dubai', country: 'United Arab Emirates', region: 'as', members: 52, meets: 'Monthly', mode: 'Online' },
  { id: 'sao-paulo', city: 'São Paulo', country: 'Brazil', region: 'sa', members: 18, meets: 'Quarterly', mode: 'Online' },
]

const flagFiles = import.meta.glob('../assets/chapters/flags/*.png', { eager: true, import: 'default' })
const codes = { 'United States': 'us', Canada: 'ca', 'United Kingdom': 'gb', Germany: 'de', Nigeria: 'ng', Australia: 'au', 'United Arab Emirates': 'ae', Brazil: 'br' }
export const flagOf = (c) => flagFiles[`../assets/chapters/flags/${codes[c.country]}.png`] || regions.find((r) => r.id === c.region).image

export const chapterName = (c) => `${c.city} Chapter`
