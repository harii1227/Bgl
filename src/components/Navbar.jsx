import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, Search, X } from 'lucide-react'
import { company, nav, services, waLink } from '../data/site'

function TopBar({ hidden }) {
  return (
    <div
      className={`hidden overflow-hidden border-b border-white/5 bg-navy-950/95 text-[13px] text-white/60 backdrop-blur transition-all duration-500 lg:block ${
        hidden ? 'h-0 opacity-0' : 'h-10 opacity-100'
      }`}
    >
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-gold-400" /> Patparganj, New Delhi · Gauriganj, Amethi
          </span>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 transition hover:text-gold-300">
            <Mail size={14} className="text-gold-400" /> {company.email}
          </a>
        </div>
        <div className="flex items-center gap-5">
          <Link to="/track" className="flex items-center gap-2 transition hover:text-gold-300">
            <Search size={14} className="text-gold-400" /> Track Shipment
          </Link>
          <span className="h-4 w-px bg-white/15" />
          <a
            href={waLink('Hello BGL!')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition hover:text-gold-300"
          >
            <MessageCircle size={14} className="text-gold-400" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

function MegaMenu({ onNavigate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full origin-top pt-4"
    >
      <div className="grid grid-cols-12 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_100px_-30px_rgba(5,13,28,0.7)] ring-1 ring-navy-900/5">
        <div className="relative col-span-4 overflow-hidden p-8 text-white">
          <img src="/images/port-cranes-sm.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-900/40" />
          <div className="relative flex h-full flex-col justify-end">
            <span className="eyebrow">Our services</span>
            <h3 className="mt-3 text-2xl font-bold leading-snug">One partner for every mile of your shipment</h3>
            <p className="mt-3 text-sm text-white/70">Sea, air, customs, road, storage and relocation, all run by one team.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/quote" onClick={onNavigate} className="btn-gold !px-5 !py-2.5 text-sm">
                Get a Quote
              </Link>
              <Link to="/services" onClick={onNavigate} className="btn-ghost !px-5 !py-2.5 text-sm">
                All services
              </Link>
            </div>
          </div>
        </div>
        <div className="col-span-8 grid grid-cols-2 gap-2 p-4">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <NavLink
                key={s.slug}
                to={`/services/${s.slug}`}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group flex items-center gap-4 rounded-2xl p-3 transition ${isActive ? 'bg-cream' : 'hover:bg-cream'}`
                }
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                  <img src={s.thumb} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                  <span className="absolute inset-0 grid place-items-center bg-navy-950/45 text-gold-300 transition group-hover:bg-navy-950/20">
                    <Icon size={22} />
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-display font-semibold text-navy-900 transition group-hover:text-gold-600">
                    {s.title}
                    <ArrowRight size={14} className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm leading-snug text-navy-900/55">{s.short}</p>
                </div>
              </NavLink>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

function MobileMenu({ onClose }) {
  const [svcOpen, setSvcOpen] = useState(false)
  const item = {
    hidden: { opacity: 0, x: 30 },
    show: (i) => ({ opacity: 1, x: 0, transition: { delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
  }
  return (
    <motion.div
      initial={{ clipPath: 'circle(0% at 100% 0%)' }}
      animate={{ clipPath: 'circle(150% at 100% 0%)' }}
      exit={{ clipPath: 'circle(0% at 100% 0%)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] overflow-y-auto bg-navy-950 text-white lg:hidden"
    >
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="relative flex min-h-full flex-col px-6 pb-10 pt-5">
        <div className="flex items-center justify-between">
          <Link to="/" onClick={onClose} className="flex items-center gap-3">
            <img src="/logo-light-mark.png" alt="BGL" className="h-14 w-auto" />
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-[0.14em]">BLESSINGS</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.26em] text-gold-400">Global Logistics Pvt Ltd</span>
            </span>
          </Link>
          <button onClick={onClose} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full border border-white/15">
            <X size={22} />
          </button>
        </div>

        <nav className="mt-10 flex-1">
          {nav.map((n, i) => (
            <motion.div key={n.to} custom={i} variants={item} initial="hidden" animate="show" className="border-b border-white/10">
              {n.children ? (
                <>
                  <button onClick={() => setSvcOpen((v) => !v)} className="flex w-full items-center justify-between py-5">
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold text-gold-500">0{i + 1}</span>
                      <span className="font-display text-3xl font-bold">{n.label}</span>
                    </span>
                    <ChevronDown className={`text-gold-400 transition ${svcOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {svcOpen && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="grid gap-2 pb-5">
                          {services.map((s) => (
                            <Link key={s.slug} to={`/services/${s.slug}`} onClick={onClose} className="flex items-center gap-3 rounded-2xl bg-white/5 p-2">
                              <img src={s.thumb} alt="" className="h-12 w-16 rounded-xl object-cover" />
                              <span className="font-semibold">{s.title}</span>
                              <ArrowRight size={16} className="ml-auto mr-2 text-gold-400" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <NavLink to={n.to} end={n.to === '/'} onClick={onClose} className="flex items-baseline gap-4 py-5">
                  {({ isActive }) => (
                    <>
                      <span className="text-xs font-semibold text-gold-500">0{i + 1}</span>
                      <span className={`font-display text-3xl font-bold ${isActive ? 'text-gold-gradient' : ''}`}>{n.label}</span>
                    </>
                  )}
                </NavLink>
              )}
            </motion.div>
          ))}
        </nav>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-10 space-y-4">
          <Link to="/quote" onClick={onClose} className="btn-gold w-full justify-center">
            Get a Free Quote <ArrowUpRight size={18} />
          </Link>
          <a href={`tel:${company.phoneRaw}`} className="btn-ghost w-full justify-center">
            <Phone size={18} /> {company.phone}
          </a>
          <p className="pt-2 text-center text-sm text-white/50">{company.email}</p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  // Menus are tied to the path they were opened on, so navigating closes them.
  const [mobileAt, setMobileAt] = useState(null)
  const [megaAt, setMegaAt] = useState(null)
  const mobileOpen = mobileAt === pathname
  const megaOpen = megaAt === pathname

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  const closeMega = () => setMegaAt(null)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <TopBar hidden={scrolled} />
        <div className={`transition-all duration-500 ${scrolled ? 'px-3 pt-3' : 'px-0 pt-0'}`}>
          <div
            onMouseLeave={() => {
              closeMega()
              setHovered(null)
            }}
            className={`relative mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ${
              scrolled
                ? 'h-[72px] rounded-full border border-white/10 bg-navy-950/92 pl-2 pr-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl'
                : 'h-24 border border-transparent px-6'
            }`}
          >
            <Link to="/" aria-label="Blessings Global Logistics home" className="group flex shrink-0 items-center gap-3 pl-2">
              <img
                src="/logo-light-mark.png"
                alt="BGL"
                className={`w-auto drop-shadow-[0_4px_20px_rgba(201,162,75,0.35)] transition-all duration-500 group-hover:scale-105 ${
                  scrolled ? 'h-12' : 'h-16'
                }`}
              />
              <span className="hidden leading-none sm:block">
                <span
                  className={`block font-display font-extrabold tracking-[0.14em] text-white transition-all duration-500 ${
                    scrolled ? 'text-lg' : 'text-xl'
                  }`}
                >
                  BLESSINGS
                </span>
                <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                  Global Logistics Pvt Ltd
                </span>
              </span>
            </Link>

            <ul className="hidden items-center lg:flex">
              {nav.map((item, i) => (
                <li
                  key={item.to}
                  onMouseEnter={() => {
                    setHovered(i)
                    setMegaAt(item.children ? pathname : null)
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMega}
                    className="relative flex items-center gap-1 px-5 py-2.5 text-[15px] font-semibold"
                  >
                    {({ isActive }) => (
                      <>
                        {hovered === i && (
                          <motion.span
                            layoutId="nav-hover"
                            className="absolute inset-0 rounded-full bg-white/10"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className={`relative transition ${isActive ? 'text-gold-400' : 'text-white/85'}`}>{item.label}</span>
                        {item.children && (
                          <ChevronDown size={15} className={`relative text-white/60 transition ${megaOpen ? 'rotate-180 text-gold-400' : ''}`} />
                        )}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute -bottom-0.5 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-gold-600 to-gold-300"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a href={`tel:${company.phoneRaw}`} className="group hidden items-center gap-3 xl:flex">
                <span className="relative grid h-11 w-11 place-items-center rounded-full bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/40 transition group-hover:bg-gold-500 group-hover:text-navy-950">
                  <span className="absolute inset-0 animate-ping rounded-full ring-1 ring-gold-500/40" />
                  <Phone size={18} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-white/50">Call anytime</span>
                  <span className="font-display text-sm font-semibold text-white">{company.phone}</span>
                </span>
              </a>
              <Link to="/quote" className="btn-gold hidden !px-6 !py-3 text-sm sm:inline-flex">
                Get a Quote <ArrowUpRight size={16} />
              </Link>
              <button
                className="grid h-12 w-12 place-items-center rounded-full bg-gold-500 text-navy-950 lg:hidden"
                onClick={() => setMobileAt(pathname)}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>

            <AnimatePresence>{megaOpen && <MegaMenu onNavigate={closeMega} />}</AnimatePresence>
          </div>
        </div>
      </header>

      <AnimatePresence>{mobileOpen && <MobileMenu onClose={() => setMobileAt(null)} />}</AnimatePresence>
    </>
  )
}
