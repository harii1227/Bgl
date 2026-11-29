import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function SectionHeading({ eyebrow, title, text, center, dark }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <span className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-navy-900'}`}>
          {title}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.1}>
          <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/70' : 'text-navy-900/65'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}

// Card that tilts in 3D toward the pointer.
export function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 18 })
  const gx = useTransform(x, [-0.5, 0.5], ['0%', '100%'])
  const gy = useTransform(y, [-0.5, 0.5], ['0%', '100%'])
  const glow = useTransform([gx, gy], ([a, b]) => `radial-gradient(400px circle at ${a} ${b}, rgba(201,162,75,0.18), transparent 60%)`)

  function onMove(e) {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  function onLeave() {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`relative ${className}`}
    >
      <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glow }} />
      {children}
    </motion.div>
  )
}

export function FaqList({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-navy-900/10 rounded-3xl border border-navy-900/10 bg-white">
      {items.map((f, i) => (
        <div key={f.q}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-8"
            aria-expanded={open === i}
          >
            <span className="font-display text-lg font-semibold text-navy-900">{f.q}</span>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
                open === i ? 'rotate-45 border-gold-500 bg-gold-500 text-navy-950' : 'border-navy-900/15 text-navy-900'
              }`}
            >
              <Plus size={18} />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 leading-relaxed text-navy-900/65 sm:px-8">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
