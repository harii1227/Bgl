import { Link, NavLink, useParams } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company, services, waLink } from '../data/site'
import { PageHero, CTA } from '../components/blocks'
import { Reveal } from '../components/ui'
import QuoteForm from '../components/QuoteForm'
import { Included, Coverage } from '../components/ServiceExtras'
import NotFound from './NotFound'

const gallery = {
  'sea-freight': ['/images/ship-river-sm.jpg', '/images/port-cranes-sm.jpg'],
  'air-freight': ['/images/warehouse-floor-sm.jpg', '/images/truck-night-sm.jpg'],
  'customs-clearance': ['/images/port-cranes-sm.jpg', '/images/sea-freight-sm.jpg'],
  'inland-transportation': ['/images/truck-road-sm.jpg', '/images/truck-night-sm.jpg'],
  warehousing: ['/images/warehouse-racks-sm.jpg', '/images/warehouse-floor-sm.jpg'],
  'packers-movers': ['/images/warehouse-racks-sm.jpg', '/images/truck-road-sm.jpg'],
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const Icon = s.icon
  const idx = services.indexOf(s)
  const next = services[(idx + 1) % services.length]

  return (
    <>
      <PageHero
        eyebrow={s.tagline}
        title={s.headline}
        text={s.short}
        crumbs={[{ label: 'Services', to: '/services' }, { label: s.title }]}
        image={s.image}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#quote" className="btn-gold">
            Get a {s.title} Quote
          </a>
          <a href={waLink(`Hello BGL, I need help with ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
      </PageHero>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="rounded-3xl border border-navy-900/10 bg-cream p-3">
              {services.map((x) => (
                <NavLink
                  key={x.slug}
                  to={`/services/${x.slug}`}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-5 py-4 font-semibold transition ${
                      isActive ? 'bg-navy-900 text-gold-300' : 'text-navy-900 hover:bg-white'
                    }`
                  }
                >
                  {x.title} <ArrowRight size={16} />
                </NavLink>
              ))}
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/25 blur-2xl" />
              <h3 className="relative text-2xl font-bold">Let’s help you!</h3>
              <div className="relative mt-6 space-y-4 text-white/75">
                <a href={`tel:${company.phoneRaw}`} className="flex items-center gap-3 hover:text-gold-300">
                  <Phone size={18} className="text-gold-400" /> {company.phone}
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-gold-300">
                  <Mail size={18} className="shrink-0 text-gold-400" /> {company.email}
                </a>
                <p className="flex gap-3">
                  <MapPin size={18} className="mt-1 shrink-0 text-gold-400" /> {company.headOffice}
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-900 text-gold-400">
                  <Icon size={30} strokeWidth={1.6} />
                </span>
                <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">{s.title}</h2>
              </div>
            </Reveal>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-900/70">
              {s.intro.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-5">
              <Reveal className="sm:col-span-3">
                <div className="h-56 overflow-hidden rounded-3xl sm:h-72">
                  <img src={gallery[s.slug][0]} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                </div>
              </Reveal>
              <Reveal delay={0.08} className="sm:col-span-2">
                <div className="relative h-56 overflow-hidden rounded-3xl sm:h-72">
                  <img src={gallery[s.slug][1]} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
                  <p className="absolute bottom-5 left-5 right-5 break-words font-display text-base font-bold leading-snug text-white lg:text-lg">{s.tagline}</p>
                </div>
              </Reveal>
            </div>

            <Included features={s.features} title={s.title} />
            <Coverage lanes={s.lanes} title={s.title} />

            <div id="quote" className="mt-16 scroll-mt-32">
              <Reveal>
                <div className="rounded-[2rem] border border-navy-900/10 bg-white p-8 shadow-[0_40px_80px_-40px_rgba(11,31,58,0.45)] sm:p-10">
                  <span className="eyebrow">Free quote</span>
                  <h3 className="mt-3 text-3xl font-bold text-navy-900">Request a {s.title} quote</h3>
                  <div className="mt-8">
                    <QuoteForm key={s.slug} defaultService={s.title} />
                  </div>
                </div>
              </Reveal>
            </div>

            <Link
              to={`/services/${next.slug}`}
              className="group mt-12 flex items-center justify-between rounded-3xl bg-cream p-8 transition hover:bg-navy-900"
            >
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">Next service</span>
                <div className="mt-1 font-display text-2xl font-bold text-navy-900 group-hover:text-white">{next.title}</div>
              </div>
              <ArrowRight className="text-navy-900 transition group-hover:translate-x-2 group-hover:text-gold-400" size={28} />
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
