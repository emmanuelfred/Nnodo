import { RouterProvider, useRoute } from './router'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import NewsPage from './pages/NewsPage'
import ArticlePage from './pages/ArticlePage'
import ContactPage from './pages/ContactPage'
import NetworkPage from './pages/NetworkPage'

function Pages() {
  const { page, param } = useRoute()
  switch (page) {
    case 'about': return <AboutPage />
    case 'news': return <NewsPage />
    case 'article': return <ArticlePage slug={param} />
    case 'contact': return <ContactPage />
    case 'network': return <NetworkPage />
    default: return <Home />
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Header />
      <main><Pages /></main>
      <Footer />
    </RouterProvider>
  )
}
