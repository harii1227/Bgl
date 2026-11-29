import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'

// Themed replacement for <select>. The option list renders in a portal so it
// is never clipped by overflow-hidden sections or skewed by 3D tilt cards.
// options: [{ value, label, icon?, hint? }]
export default function Select({ value, onChange, options, variant = 'light', className = '', ariaLabel }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [pos, setPos] = useState(null)
  const btn = useRef(null)
  const panel = useRef(null)
  const id = useId()
  const dark = variant === 'dark'
  const selected = options.find((o) => o.value === value) || options[0]
  const SelIcon = selected.icon

  const place = () => {
    const r = btn.current.getBoundingClientRect()
    const h = Math.min(options.length * 60 + 16, 420)
    const below = window.innerHeight - r.bottom
    const up = below < h + 16 && r.top > below
    setPos({ left: r.left, width: r.width, top: up ? r.top - h - 8 : r.bottom + 8, maxH: h, up })
  }

  useLayoutEffect(() => {
    if (!open) return
    place()
    const on = () => place()
    window.addEventListener('scroll', on, true)
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on, true)
      window.removeEventListener('resize', on)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (!btn.current?.contains(e.target) && !panel.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('touchstart', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('touchstart', close)
    }
  }, [open])

  const openList = () => {
    setActive(Math.max(0, options.indexOf(selected)))
    setOpen(true)
  }
  const choose = (o) => {
    onChange(o.value)
    setOpen(false)
    btn.current?.focus()
  }

  function onKey(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) return openList()
      const d = e.key === 'ArrowDown' ? 1 : -1
      setActive((a) => (a + d + options.length) % options.length)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (open) choose(options[active])
      else openList()
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className={`relative ${className}`}>
      <button
        ref={btn}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={id}
        aria-label={ariaLabel}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
        className={`group flex w-full items-center gap-3 text-left outline-none transition ${
          dark
            ? 'h-full rounded-2xl bg-white/10 px-4 py-3 text-white hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-gold-400'
            : `fx h-14 !pb-0 px-3 ${open ? '!border-gold-500/70 !bg-white shadow-[0_12px_30px_-12px_rgba(201,162,75,0.45)]' : ''}`
        }`}
      >
        {SelIcon && (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-navy-900 text-gold-400">
            <SelIcon size={16} />
          </span>
        )}
        <span className="flex-1 truncate font-medium">{selected.label}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 transition duration-300 ${open ? 'rotate-180 text-gold-500' : dark ? 'text-white/60' : 'text-navy-900/40'}`}
        />
      </button>

      {createPortal(
        <AnimatePresence>
          {open && pos && (
            <motion.ul
              ref={panel}
              id={id}
              role="listbox"
              initial={{ opacity: 0, y: pos.up ? 8 : -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: pos.up ? 6 : -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'fixed', left: pos.left, top: pos.top, width: Math.max(pos.width, 220), maxHeight: pos.maxH }}
              className={`z-[80] overflow-auto rounded-2xl p-2 shadow-[0_30px_70px_-20px_rgba(5,13,28,0.55)] ${
                dark ? 'border border-white/10 bg-navy-900/95 text-white backdrop-blur-xl' : 'border border-navy-900/10 bg-white text-navy-900'
              } ${pos.up ? 'origin-bottom' : 'origin-top'}`}
            >
              {options.map((o, i) => {
                const Icon = o.icon
                const isSel = o.value === selected.value
                const isAct = i === active
                return (
                  <motion.li
                    key={o.value}
                    role="option"
                    aria-selected={isSel}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.025 }}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => choose(o)}
                    className={`relative flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition ${
                      isAct ? (dark ? 'bg-white/10' : 'bg-cream') : ''
                    }`}
                  >
                    {isAct && <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />}
                    {Icon && (
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition ${
                          isSel || isAct ? 'bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950' : dark ? 'bg-white/10 text-gold-300' : 'bg-navy-900 text-gold-400'
                        }`}
                      >
                        <Icon size={16} />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate font-semibold ${isSel ? 'text-gold-600' : ''} ${isSel && dark ? '!text-gold-300' : ''}`}>
                        {o.label}
                      </span>
                      {o.hint && <span className={`block truncate text-xs ${dark ? 'text-white/50' : 'text-navy-900/50'}`}>{o.hint}</span>}
                    </span>
                    {isSel && <Check size={17} className={dark ? 'text-gold-300' : 'text-gold-600'} />}
                  </motion.li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  )
}
