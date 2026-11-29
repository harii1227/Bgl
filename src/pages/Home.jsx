import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Clock, FileCheck2, Globe2, Headphones, MapPin, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { company, faqs, industries, process, services, values } from '../data/site'
import { Reveal, SectionHeading, FaqList } from '../components/ui'
import { CTA, ServiceCard } from '../components/blocks'
import QuoteForm from '../components/QuoteForm'

const Globe = lazy(() => import('../three/Globe'))

const stats = [
  { v: '6', l: 'Integrated services' },
  { v: '24/7', l: 'Support on call & WhatsApp' },
  { v: '2', l: 'Offices: Delhi & Amethi' },
  { v: 'Pan-India', l: 'Road network coverage' },
]

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const globeY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-navy-950 text-white">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute left-1/2 top-1/3 h-[44rem] w-[44rem] -translate-x-1/4 rounded-full bg-navy-600/35 blur-[120px]" />
      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <motion.div style={{ y: globeY }} className="absolute inset-0 lg:left-[38%]">
        <Suspense fallback={null}>
          <Globe className="h-full w-full opacity-40 sm:opacity-60 lg:opacity-100" />
        </Suspense>
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="pointer-events-none relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-24 pt-40 sm:pb-60 md:pb-40"
      >
        <div className="pointer-events-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300"
          >
            <Sparkles size={14} /> End-to-end logistics from New Delhi
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            Your cargo,
            <br />
            <span className="text-gold-gradient">delivered worldwide</span>
            <br />
            with care.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/70"
          >
            Sea and air freight, customs clearance, inland transport, warehousing and relocation. Planned, documented
            and tracked by one accountable team at {company.legal}.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link to="/quote" className="btn-gold">
              Get a Free Quote <ArrowUpRight size={18} />
            </Link>
            <Link to="/services" className="btn-ghost">
              Explore Services
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 hidden sm:block">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="glass grid grid-cols-2 rounded-t-3xl md:grid-cols-4"
          >
            {stats.map((s, i) => (
              <div key={s.l} className={`px-6 py-6 ${i ? 'md:border-l md:border-white/10' : ''}`}>
                <div className="font-display text-2xl font-bold text-gold-400 sm:text-3xl">{s.v}</div>
                <div className="mt-1 text-sm text-white/60">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...services.map((s) => s.title), 'Door to Door', 'Project Cargo', 'Cold Chain', 'E-commerce Logistics']
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-gold-500/20 bg-navy-900 py-5">
      <div className="marquee flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg font-semibold uppercase tracking-[0.15em] text-white/80">
            {t} <span className="text-gold-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  const points = [
    { icon: ShieldCheck, t: 'Compliance-first documentation' },
    { icon: Clock, t: 'Committed timelines, honest updates' },
    { icon: Globe2, t: 'Global carrier & agent network' },
    { icon: Headphones, t: 'A named contact for every shipment' },
  ]
  return (
    <section className="relative overflow-hidden px-6 py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative grid h-[560px] grid-cols-6 grid-rows-6 gap-4">
            <div className="relative col-span-5 row-span-5 overflow-hidden rounded-[2.5rem]">
              <img src="/images/port-cranes.jpg" alt="Cranes loading containers at a port" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/60 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 h-[46%] w-[48%] overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl">
              <img src="/images/warehouse-floor-sm.jpg" alt="Warehouse operations" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="absolute right-0 top-10 grid h-32 w-32 place-items-center rounded-full bg-navy-950 shadow-2xl">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]" aria-hidden>
                <defs>
                  <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text fontFamily="Sora" fontSize="10.5" fontWeight="700" letterSpacing="3.2" fill="#dcbc6c">
                  <textPath href="#circ">BLESSINGS • GLOBAL • LOGISTICS •</textPath>
                </text>
              </svg>
              <span className="font-display text-xl font-extrabold text-white">BGL</span>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-8 -right-4 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-20px_rgba(11,31,58,0.4)] sm:right-8"
          >
            <div className="font-display text-4xl font-extrabold text-navy-900">
              One <span className="text-gold-500">team</span>
            </div>
            <div className="mt-1 text-sm text-navy-900/60">from booking to doorstep</div>
          </motion.div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About BGL"
            title={
              <>
                Logistics built on <span className="text-gold-gradient">trust</span> and precision
              </>
            }
            text={`${company.legal} is a New Delhi–based freight forwarding and supply chain company. We help manufacturers, traders, exporters and families move goods across India and around the world, and we take full responsibility for every step in between.`}
          />
          <Reveal delay={0.15}>
            <p className="mt-5 leading-relaxed text-navy-900/65">
              Instead of passing your shipment between vendors, we plan the route, prepare the paperwork, book the
              carrier, clear customs and arrange delivery ourselves. You deal with one team that knows your cargo.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map(({ icon: I, t }, i) => (
              <Reveal key={t} delay={0.1 + i * 0.05}>
                <div className="flex items-center gap-3 rounded-2xl border border-navy-900/10 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-500/15 text-gold-600">
                    <I size={20} />
                  </span>
                  <span className="font-semibold text-navy-900">{t}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <Link to="/about" className="btn-navy mt-10">
              More about us <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="bg-cream px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Complete logistics, under one roof"
            text="Pick a single service or combine them into one managed solution. Either way, you get the same accountability."
          />
          <Reveal>
            <Link to="/services" className="btn-navy">
              All services <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const icons = [MapPin, FileCheck2, Globe2, Truck]
  return (
    <section className="relative overflow-hidden bg-navy-950 px-6 py-28 text-white">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          dark
          center
          eyebrow="How it works"
          title="From enquiry to doorstep in four clear steps"
          text="A simple, transparent process, so you always know what happens next."
        />
        <div className="relative mt-20 grid gap-10 md:grid-cols-4">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="absolute left-[12%] right-[12%] top-10 hidden h-px origin-left bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600 md:block"
          />
          {process.map((p, i) => {
            const I = icons[i]
            return (
              <Reveal key={p.step} delay={i * 0.15} className="relative text-center">
                <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border border-gold-500/40 bg-navy-900 text-gold-400 shadow-[0_0_40px_-5px_rgba(201,162,75,0.4)]">
                  <I size={30} strokeWidth={1.5} />
                  <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-gold-500 font-display text-xs font-bold text-navy-950">
                    {p.step}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{p.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ImageBand() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  return (
    <section ref={ref} className="relative h-[560px] overflow-hidden">
      <motion.img src="/images/truck-road.jpg" alt="Truck on a highway" style={{ y }} className="absolute inset-0 h-[130%] w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/20" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 text-white">
        <Reveal>
          <span className="eyebrow">Road · Rail · Sea · Air</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            From the factory gate <span className="text-gold-gradient">to the world’s ports.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Pan-India trucking connects your cargo to JNPT, Mundra and the ICDs, and our sea and air partners take it the rest of the way.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/services/inland-transportation" className="btn-gold">
              Inland Transportation <ArrowUpRight size={18} />
            </Link>
            <Link to="/quote" className="btn-ghost">
              Plan a shipment
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhyAndQuote() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Why choose BGL"
            title="The partner your supply chain deserves"
            text="We are a young company with an experienced approach: fewer promises and more follow-through."
          />
          <div className="mt-10 space-y-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="group flex gap-5 rounded-2xl p-4 transition hover:bg-cream">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-400 transition group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Check size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">{v.title}</h3>
                    <p className="mt-1 text-navy-900/60">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <div className="relative rounded-[2rem] border border-navy-900/10 bg-white p-8 shadow-[0_40px_80px_-40px_rgba(11,31,58,0.45)] sm:p-10">
            <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            <span className="eyebrow">Free quote</span>
            <h3 className="mt-3 text-3xl font-bold text-navy-900">Get your freight estimate</h3>
            <p className="mt-2 text-navy-900/60">Share a few details and our team will respond with options and pricing.</p>
            <div className="mt-8">
              <QuoteForm compact />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading center eyebrow="Industries" title="Built for the cargo that keeps India trading" />
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {industries.map((t, i) => (
            <Reveal key={t} delay={i * 0.04}>
              <span className="inline-block rounded-full border border-navy-900/10 bg-white px-6 py-3 font-semibold text-navy-900 transition hover:-translate-y-1 hover:border-gold-500 hover:text-gold-600 hover:shadow-lg">
                {t}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions we hear often"
            text="Can’t find your answer? Call or WhatsApp us. A real person will reply."
          />
          <Reveal delay={0.15}>
            <Link to="/contact" className="btn-navy mt-8">
              Talk to us <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-3">
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <ImageBand />
      <WhyAndQuote />
      <Industries />
      <Faq />
      <CTA />
    </>
  )
}
