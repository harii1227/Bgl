import { useState } from 'react'
import { motion } from 'framer-motion'
import { Anchor, CheckCircle2, FileCheck2, MessageCircle, PackageCheck, Search, Ship } from 'lucide-react'
import { company, waLink } from '../data/site'
import { PageHero } from '../components/blocks'
import Select from '../components/Select'

const refTypes = [
  { value: 'Booking No.', label: 'Booking No.', hint: 'Any mode' },
  { value: 'B/L No.', label: 'B/L No.', hint: 'Sea freight' },
  { value: 'AWB No.', label: 'AWB No.', hint: 'Air freight' },
  { value: 'LR / Docket No.', label: 'LR / Docket No.', hint: 'Road transport' },
  { value: 'Container No.', label: 'Container No.', hint: 'e.g. ABCU1234567' },
]
import { Reveal, SectionHeading } from '../components/ui'

const milestones = [
  { icon: FileCheck2, t: 'Booking confirmed' },
  { icon: Anchor, t: 'Departed origin' },
  { icon: Ship, t: 'In transit' },
  { icon: CheckCircle2, t: 'Customs cleared' },
  { icon: PackageCheck, t: 'Delivered' },
]

export default function Track() {
  const [id, setId] = useState('')
  const [type, setType] = useState('Booking No.')

  function submit(e) {
    e.preventDefault()
    window.open(waLink(`Hello BGL, please share the latest status for ${type} ${id.trim()}.`), '_blank', 'noopener')
  }

  return (
    <>
      <PageHero
        eyebrow="Shipment status"
        title={
          <>
            Where is my <span className="text-gold-gradient">shipment?</span>
          </>
        }
        text="Send us your booking, B/L, AWB or LR number and our operations team will reply with the latest status, usually within minutes during working hours."
        crumbs={[{ label: 'Track' }]}
        image="/images/ship-river.jpg"
        show3d
      >
        <form onSubmit={submit} className="glass mt-10 flex max-w-xl flex-col gap-3 rounded-3xl p-3 sm:flex-row">
          <Select
            variant="dark"
            ariaLabel="Reference type"
            className="sm:w-48"
            value={type}
            onChange={setType}
            options={refTypes}
          />
          <input
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Enter reference number"
            className="flex-1 rounded-2xl bg-white px-4 py-3 text-navy-900 outline-none"
          />
          <button className="btn-gold justify-center whitespace-nowrap">
            <Search size={18} /> Get Status
          </button>
        </form>
      </PageHero>

      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Milestone updates"
            title="You’ll hear from us at every stage"
            text="Every BGL shipment comes with proactive updates on WhatsApp or email, so you don’t have to chase anyone."
          />
          <div className="relative mt-20 grid gap-8 sm:grid-cols-5">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8 }}
              className="absolute left-[10%] right-[10%] top-9 hidden h-0.5 origin-left bg-gradient-to-r from-gold-600 to-gold-300 sm:block"
            />
            {milestones.map(({ icon: I, t }, i) => (
              <Reveal key={t} delay={i * 0.15} className="relative text-center">
                <div className="mx-auto grid h-18 w-18 place-items-center rounded-full border-4 border-white bg-navy-900 p-5 text-gold-400 shadow-xl">
                  <I size={28} />
                </div>
                <p className="mt-4 font-display font-semibold text-navy-900">{t}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-20 text-center">
            <a
              href={waLink('Hello BGL, I would like an update on my shipment.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy"
            >
              <MessageCircle size={18} /> Chat with operations · {company.phone}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
