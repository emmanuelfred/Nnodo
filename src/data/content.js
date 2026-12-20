import { img } from '../assets'
import { articles } from './articles'
import { routes } from '../router'

export const site = {
  name: 'Izhi Nnodo In Diaspora',
  tagline: 'Connecting Roots Across Continents',
}

export const navLinks = [
  { id: 'home', label: 'Home', href: routes.home },
  { id: 'about', label: 'About Us', href: routes.about },
  { id: 'programs', label: 'Our Programs', href: '#programs', children: [
    { label: 'Education & Scholarships', href: '#programs' },
    { label: 'Health & Welfare', href: '#programs' },
    { label: 'Community Development', href: '#programs' },
    { label: 'Culture & Heritage', href: '#programs' },
  ] },
  { id: 'impact', label: 'Impact', href: '#impact' },
  { id: 'network', label: 'Diaspora Network', href: routes.network },
  { id: 'news', label: 'News & Updates', href: routes.news },
  { id: 'contact', label: 'Contact', href: routes.contact },
]

export const pillars = [
  { icon: 'users', label: ['Community', 'Unity'] },
  { icon: 'cap', label: ['Education &', 'Skills Development'] },
  { icon: 'hand', label: ['Social Support', '& Welfare'] },
  { icon: 'chart', label: ['Diaspora & Homeland', 'Development'] },
  { icon: 'handshake', label: ['Cultural Heritage', 'Preservation'] },
]

export const stats = [
  { icon: 'globe', value: 5, suffix: '+', label: 'Continents' },
  { icon: 'users', value: 10, suffix: 'K+', label: 'Members & Supporters' },
  { icon: 'heart', value: 100, suffix: '+', label: 'Communities Reached' },
  { icon: 'trophy', text: 'Countless', label: 'Lives Touched' },
]

export const programs = [
  { title: ['Education', '& Scholarships'], text: 'Supporting students and advancing learning at all levels.', image: img.programs.education, alt: 'Graduation cap on stacked books' },
  { title: ['Health &', 'Welfare'], text: 'Promoting healthy lives and social well-being.', image: img.programs.health, alt: 'First aid kit and medical supplies' },
  { title: ['Community', 'Development'], text: 'Building infrastructure and improving livelihoods.', image: img.programs.community, alt: 'Seedling growing from coins' },
  { title: ['Culture &', 'Heritage'], text: 'Preserving our language, traditions, and identity.', image: img.programs.culture, alt: 'Carved wooden mask' },
]

export const news = articles.filter((x) => x.home).map((x) => ({ tag: x.category.toUpperCase(), title: x.title, date: x.dateLabel, image: x.image, href: routes.article(x.slug) }))

export const chapters = [
  { name: 'North America', image: img.chapters.na },
  { name: 'Europe', image: img.chapters.eu },
  { name: 'Africa', image: img.chapters.af },
  { name: 'Oceania', image: img.chapters.oc },
  { name: 'Asia', image: img.chapters.as },
  { name: 'South America', image: img.chapters.sa },
]

export const footerLinks = {
  'Quick Links': [['Home', routes.home], ['About Us', routes.about], ['Our Programs', '#programs'], ['Impact', '#impact'], ['Donate', '#donate']],
  Community: [['Diaspora Network', routes.network], ['Join a Chapter', routes.network], ['News & Updates', routes.news], ['Chapters', routes.network]],
  Support: [['Contact Us', routes.contact], ['FAQs', routes.contact], ['Privacy Policy', routes.contact], ['Terms of Use', routes.contact]],
}
