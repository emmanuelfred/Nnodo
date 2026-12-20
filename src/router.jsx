import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'

/*
  Tiny hash router. Page URLs are plain "#names" (no slashes) so they also work inside sandboxed
  previews. Any other hash (#programs, #donate …) is treated as a section anchor on the Home page.
  To move to react-router later, replace `routes`/`useRoute` and swap <a href={routes.x}> for <Link>.
*/
export const routes = {
  home: '#home',
  about: '#about-us',
  news: '#news-updates',
  network: '#diaspora-network',
  contact: '#contact-us',
  article: (slug) => `#article-${slug}`,
}

export function parseHash(hash) {
  const h = (hash || '').replace(/^#/, '')
  if (h === 'about-us') return { page: 'about', hash: h }
  if (h === 'news-updates') return { page: 'news', hash: h }
  if (h === 'diaspora-network') return { page: 'network', hash: h }
  if (h === 'contact-us') return { page: 'contact', hash: h }
  if (h.startsWith('article-')) return { page: 'article', param: h.slice(8), hash: h }
  return { page: 'home', hash: h }
}

const Ctx = createContext(parseHash(window.location.hash))
export const useRoute = () => useContext(Ctx)

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  // After a page change: top of page, or scroll to the section anchor on Home.
  useLayoutEffect(() => {
    const el = route.page === 'home' && route.hash ? document.getElementById(route.hash) : null
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [route.page, route.param, route.hash])

  useEffect(() => {
    const titles = { home: 'Connecting Roots Across Continents', about: 'About Us', news: 'News & Updates', network: 'Diaspora Network', contact: 'Contact Us', article: 'News & Updates' }
    document.title = `${titles[route.page]} — Izhi Nnodo In Diaspora`
  }, [route.page])

  return <Ctx.Provider value={route}>{children}</Ctx.Provider>
}
