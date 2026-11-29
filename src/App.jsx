import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { WhatsAppFab } from './components/blocks'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Track from './pages/Track'
import Quote from './pages/Quote'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { company, services } from './data/site'

const titles = {
  '/': `${company.legal} | Freight Forwarding & Logistics, New Delhi`,
  '/about': 'About Us',
  '/services': 'Services',
  '/track': 'Track Shipment',
  '/quote': 'Get a Quote',
  '/contact': 'Contact',
}

function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    const svc = services.find((s) => pathname === `/services/${s.slug}`)
    const t = svc ? svc.title : titles[pathname]
    document.title = pathname === '/' ? titles['/'] : `${t || 'Page not found'} | ${company.name}`
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/track" element={<Track />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
