import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { company, services } from '../data/site'

const YEAR = new Date().getFullYear()
const WORD = 'BGL'
const ease = [0.22, 1, 0.36, 1]
const wordClass =
  'flex justify-center gap-[1.2vw] font-display font-extrabold leading-[0.78] tracking-tight text-[17vw] xl:gap-3 xl:text-[10.5rem]'

// Giant brand wordmark: letters rise in on scroll, and a gold
// spotlight follows the pointer (or drifts on its own on touch screens).
function BigWordmark() {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(80)
  const drift = useRef(null)
  const mask = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, #000 0%, #000 25%, transparent 70%)`

  const startDrift = () => {
    const w = ref.current?.offsetWidth || 1000
    drift.current?.stop()
    my.set((ref.current?.offsetHeight || 160) * 0.55)
    drift.current = animate(mx, [0, w], { duration: 7, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' })
  }
  useEffect(() => {
    startDrift()
    return () => drift.current?.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onMove(e) {
    drift.current?.stop()
    const r = ref.current.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  const letters = WORD.split('')
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={startDrift} aria-hidden className="relative select-none overflow-hidden pb-[1vw] pt-2 xl:pb-3">
      <div
        className={wordClass}
        style={{
          backgroundImage: 'linear-gradient(180deg, rgba(234,215,161,0.32) 0%, rgba(201,162,75,0.14) 45%, rgba(201,162,75,0.03) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        {letters.map((l, i) => (
          <motion.span
            key={i}
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.07, ease }}
            className="inline-block"
          >
            {l}
          </motion.span>
        ))}
      </div>
      <motion.div
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className={`pointer-events-none absolute inset-x-0 top-2 ${wordClass}`}
      >
        {letters.map((l, i) => (
          <span
            key={i}
            className="inline-block bg-gradient-to-b from-gold-300 via-gold-500 to-gold-600 bg-clip-text text-transparent"
          >
            {l}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 pb-4 pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <img src="/logo-light.png" alt="Blessings Global Logistics Pvt Ltd" className="h-28 w-auto" />
            <p className="mt-4 max-w-sm leading-relaxed">
              Freight forwarding and logistics from New Delhi to the world. Sea, air, customs, road, storage and
              relocation, managed by one team.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-white/40">GSTIN: {company.gstin}</p>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Company</h4>
            <ul className="mt-4 space-y-2.5 text-[15px] sm:text-base">
              {[
                ['/', 'Home'],
                ['/about', 'About Us'],
                ['/services', 'Services'],
                ['/track', 'Track Shipment'],
                ['/quote', 'Get a Quote'],
                ['/contact', 'Contact'],
              ].map(([to, l]) => (
                <li key={to}>
                  <Link to={to} className="transition hover:text-gold-300">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Services</h4>
            <ul className="mt-4 space-y-2.5 text-[15px] sm:text-base">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition hover:text-gold-300">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 space-y-4 lg:col-span-3">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">Reach Us</h4>
            <div className="flex gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-gold-400" />
              <p>
                <span className="block font-semibold text-white">Head Office</span>
                {company.headOffice}
              </p>
            </div>
            <div className="flex gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-gold-400" />
              <p>
                <span className="block font-semibold text-white">Branch Office</span>
                {company.branchOffice}
              </p>
            </div>
            <a href={`tel:${company.phoneRaw}`} className="flex gap-3 transition hover:text-gold-300">
              <Phone size={18} className="shrink-0 text-gold-400" /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex gap-3 break-all transition hover:text-gold-300">
              <Mail size={18} className="shrink-0 text-gold-400" /> {company.email}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm sm:flex-row">
          <p className="text-center sm:text-left">
            © {YEAR} {company.legal}. All rights reserved.
          </p>
          <p className="text-center text-white/55">
            Designed &amp; Developed by{' '}
            <a
              href="https://arh-consultancy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-400 underline-offset-4 transition hover:text-gold-300 hover:underline"
            >
              ARH Consultancy
            </a>
          </p>
          <Link to="/quote" className="group flex items-center gap-2 font-semibold text-gold-400">
            Start a shipment <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <BigWordmark />
      </div>
    </footer>
  )
}
