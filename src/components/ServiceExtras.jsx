import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

function DrawCheck({ delay }) {
  return (
    <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 shadow-lg ring-1 ring-gold-500/30 transition duration-500 group-hover:from-gold-400 group-hover:to-gold-600">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <motion.circle
          cx="12"
          cy="12"
          r="9.5"
          className="stroke-gold-400 transition-colors duration-500 group-hover:stroke-navy-950"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease }}
        />
        <motion.path
          d="M7.5 12.5l3 3 6-6.5"
          className="stroke-gold-300 transition-colors duration-500 group-hover:stroke-navy-950"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: delay + 0.6, ease }}
        />
      </svg>
    </span>
  )
}

export function Included({ features, title }) {
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
          <span className="eyebrow">What’s included</span>
          <h3 className="mt-3 text-3xl font-bold text-navy-900">
            Everything handled, <span className="text-gold-gradient">end to end</span>
          </h3>
        </motion.div>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-navy-900"
        >
          <Sparkles size={15} className="text-gold-500" /> {features.length} inclusions with every {title.toLowerCase()} booking
        </motion.span>
      </div>

      <div className="mt-8 grid gap-5 [perspective:1200px] sm:grid-cols-2">
        {features.map((f, i) => (
          <motion.div
            key={f}
            initial={{ opacity: 0, y: 40, rotateX: -25 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.12 + Math.floor(i / 2) * 0.08, ease }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl p-px"
          >
            {/* rotating gold border, revealed on hover */}
            <div className="absolute inset-0 bg-navy-900/10 transition duration-500 group-hover:opacity-0" />
            <div className="absolute -inset-[60%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#c9a24b_70deg,#f1d98f_110deg,transparent_180deg,transparent_360deg)] opacity-0 transition duration-500 group-hover:opacity-100" />

            <div className="relative flex h-full items-center gap-5 overflow-hidden rounded-[15px] bg-white p-5 pr-14 transition-shadow duration-500 group-hover:shadow-[0_25px_50px_-25px_rgba(11,31,58,0.45)]">
              {/* light sweep */}
              <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold-300/25 to-transparent transition-all duration-1000 group-hover:left-[130%]" />
              <DrawCheck delay={0.2 + i * 0.08} />
              <span className="relative font-semibold leading-snug text-navy-900">{f}</span>
              <span className="absolute right-3 top-3 rounded-full bg-gold-500/12 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-gold-600 ring-1 ring-gold-500/30 transition duration-500 group-hover:bg-gold-500 group-hover:text-navy-950">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500 transition-all duration-700 group-hover:w-full" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Coverage({ lanes, title }) {
  const n = lanes.length
  const edge = `${50 / n}%`
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease }}
      className="relative mt-16 overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white sm:p-10"
    >
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-navy-600/50 blur-3xl" />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="eyebrow">Coverage</span>
          <h3 className="mt-3 text-3xl font-bold">
            Where we move your <span className="text-gold-gradient">cargo</span>
          </h3>
          <p className="mt-2 text-white/60">Key regions, lanes and gateways for {title.toLowerCase()}.</p>
        </div>
        <span className="relative hidden h-14 w-14 place-items-center rounded-2xl bg-gold-500/15 sm:grid text-gold-400 ring-1 ring-gold-500/40">
          <span className="absolute inset-0 animate-ping rounded-2xl ring-1 ring-gold-500/30" />
          <MapPin size={24} />
        </span>
      </div>

      <div className="relative mt-12">
        {/* desktop: horizontal route */}
        <div className="absolute top-[11px] hidden h-0.5 bg-white/10 md:block" style={{ left: edge, right: edge }}>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            className="h-full origin-left bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500"
          />
          <span className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 animate-[travel-x_3.2s_ease-in-out_infinite] rounded-full bg-white shadow-[0_0_14px_4px_rgba(241,217,143,0.9)]" />
        </div>
        {/* mobile: vertical route */}
        <div className="absolute bottom-6 left-[11px] top-3 w-0.5 bg-white/10 md:hidden">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            className="h-full origin-top bg-gradient-to-b from-gold-600 via-gold-300 to-gold-500"
          />
          <span className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 animate-[travel-y_3.2s_ease-in-out_infinite] rounded-full bg-white shadow-[0_0_14px_4px_rgba(241,217,143,0.9)]" />
        </div>

        <ol className="relative grid gap-7 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-3" style={{ '--n': n }}>
          {lanes.map((l, i) => (
            <motion.li
              key={l}
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.5 + i * 0.18 }}
              className="group flex items-center gap-4 md:flex-col md:gap-0 md:text-center"
            >
              <span className="relative grid h-6 w-6 shrink-0 place-items-center">
                <span
                  className="absolute inset-0 animate-ping rounded-full bg-gold-400/40"
                  style={{ animationDelay: `${i * 0.35}s`, animationDuration: '2.4s' }}
                />
                <span className="relative h-6 w-6 rounded-full border-2 border-gold-400 bg-navy-950 transition duration-300 group-hover:scale-125 group-hover:bg-gold-400" />
                <span className="absolute h-2 w-2 rounded-full bg-gold-300 transition group-hover:bg-navy-950" />
              </span>
              <span className="md:mt-5">
                <span className="block text-[11px] font-semibold tracking-[0.2em] text-gold-500/70">{String(i + 1).padStart(2, '0')}</span>
                <span className="mt-1 block font-display font-semibold leading-snug text-white transition group-hover:text-gold-300">
                  {l}
                </span>
              </span>
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="relative mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
        <p className="text-sm text-white/60">Don’t see your lane? We can usually arrange it through our partner network.</p>
        <Link to="/quote" className="group inline-flex items-center gap-2 text-sm font-semibold text-gold-400">
          Ask about your route <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.section>
  )
}
