import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronRight, MessageCircle, Phone } from 'lucide-react'
import { company, waLink } from '../data/site'
import { Reveal, TiltCard } from './ui'

const Containers = lazy(() => import('../three/Containers'))

export function PageHero({ eyebrow, title, text, crumbs = [], children, image, show3d = false }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-24 pt-44 text-white lg:pt-52">
      {image && (
        <motion.img
          src={image}
          alt=""
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60" />
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-navy-600/40 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-white/50" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold-300">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight size={14} />
                {c.to ? (
                  <Link to={c.to} className="hover:text-gold-300">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-gold-300">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow mt-8">
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          {text && (
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
            >
              {text}
            </motion.p>
          )}
          {children}
        </div>
        {show3d && (
          <div className="hidden h-[380px] lg:col-span-5 lg:block">
            <Suspense fallback={null}>
              <Containers className="h-full w-full" />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  )
}

export function ServiceCard({ s, i = 0 }) {
  const Icon = s.icon
  return (
    <Reveal delay={(i % 3) * 0.08} className="h-full">
      <TiltCard className="group h-full overflow-hidden rounded-3xl border border-navy-900/10 bg-white transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(11,31,58,0.45)]">
        <Link to={`/services/${s.slug}`} className="relative flex h-full flex-col">
          <div className="relative h-56 overflow-hidden">
            <img
              src={s.thumb}
              alt={s.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
            <span className="absolute left-6 right-6 top-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{s.tagline}</span>
          </div>
          <span className="absolute left-6 top-48 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 text-gold-400 shadow-xl ring-4 ring-white transition duration-500 group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950">
            <Icon size={28} strokeWidth={1.6} />
          </span>
          <div className="flex flex-1 flex-col p-7 pt-12">
            <h3 className="text-2xl font-bold text-navy-900">{s.title}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-navy-900/60">{s.short}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-600">
              Explore service <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  )
}

export function CTA() {
  return (
    <section className="px-6 py-24">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy-900 px-8 py-20 text-white sm:px-16">
          <img src="/images/ship-river.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/50" />
          <div className="bg-grid absolute inset-0 opacity-50" />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-500/25 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-navy-600/60 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="eyebrow">Ready when you are</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
                Have cargo to move? <span className="text-gold-gradient">Let’s plan it together.</span>
              </h2>
              <p className="mt-5 text-lg text-white/70">
                Tell us what, where and when. You will get a clear, itemised quote and a named contact for the whole shipment.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/quote" className="btn-gold">
                Get a Free Quote <ArrowUpRight size={18} />
              </Link>
              <a href={`tel:${company.phoneRaw}`} className="btn-ghost">
                <Phone size={18} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function WhatsAppFab() {
  return (
    <a
      href={waLink('Hello BGL, I would like to discuss a shipment.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] transition hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
      <MessageCircle size={26} className="relative" />
    </a>
  )
}
