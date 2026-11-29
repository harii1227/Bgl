import { useState } from 'react'
import { AtSign, Building2, Mail, MapPin, MessageCircle, Phone, Tag, User, NotebookPen } from 'lucide-react'
import { company, mailLink, waLink } from '../data/site'
import { PageHero } from '../components/blocks'
import { Reveal, TiltCard } from '../components/ui'
import Field from '../components/Field'

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const body = () =>
    `Name: ${f.name}\nPhone: ${f.phone}${f.email ? `\nEmail: ${f.email}` : ''}\nSubject: ${f.subject}\n\n${f.message}`

  function send(e, via) {
    e.preventDefault()
    const form = e.currentTarget.form || e.currentTarget
    if (!form.reportValidity()) return
    window.open(via === 'email' ? mailLink(f.subject || 'Enquiry', body()) : waLink(body()), '_blank', 'noopener')
  }

  const cards = [
    { icon: Building2, t: 'Head Office', d: company.headOffice },
    { icon: MapPin, t: 'Branch Office', d: company.branchOffice },
    { icon: Phone, t: 'Call / WhatsApp', d: company.phone, href: `tel:${company.phoneRaw}` },
    { icon: Mail, t: 'Email', d: company.email, href: `mailto:${company.email}` },
  ]

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s get your cargo <span className="text-gold-gradient">moving</span>
          </>
        }
        text="Shipment enquiry, a freight quote or a custom supply chain plan: our team is a call, a message or an email away."
        crumbs={[{ label: 'Contact' }]}
        image="/images/truck-night.jpg"
      />

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: I, t, d, href }, i) => {
            const inner = (
              <TiltCard className="h-full rounded-3xl border border-navy-900/10 bg-white p-7 transition hover:border-gold-500 hover:shadow-xl">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-gold-400">
                  <I size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{t}</h3>
                <p className="mt-2 break-words text-navy-900/65">{d}</p>
              </TiltCard>
            )
            return (
              <Reveal key={t} delay={i * 0.07}>
                {href ? <a href={href}>{inner}</a> : inner}
              </Reveal>
            )
          })}
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-10 lg:grid-cols-2">
          <Reveal>
            <form onSubmit={(e) => send(e, 'whatsapp')} className="rounded-[2rem] border border-navy-900/10 bg-white p-8 shadow-[0_40px_80px_-40px_rgba(11,31,58,0.35)] sm:p-10">
              <span className="eyebrow">Any query?</span>
              <h2 className="mt-3 text-3xl font-bold text-navy-900">Send us a message</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Field label="Your name" icon={User} required value={f.name} onChange={set('name')} autoComplete="name" />
                <Field label="Mobile" icon={Phone} type="tel" required value={f.phone} onChange={set('phone')} autoComplete="tel" />
                <Field label="Email address" icon={AtSign} type="email" value={f.email} onChange={set('email')} autoComplete="email" />
                <Field label="Subject" icon={Tag} required value={f.subject} onChange={set('subject')} />
                <Field
                  textarea
                  className="sm:col-span-2"
                  label="How can we help?"
                  icon={NotebookPen}
                  required
                  value={f.message}
                  onChange={set('message')}
                />
                <button className="btn-gold justify-center">
                  <MessageCircle size={18} /> Send on WhatsApp
                </button>
                <button type="button" onClick={(e) => send(e, 'email')} className="btn-navy justify-center">
                  <Mail size={18} /> Send by Email
                </button>
              </div>
            </form>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full min-h-[420px] overflow-hidden rounded-[2rem] border border-navy-900/10">
              <iframe
                title="BGL Head Office map"
                src="https://www.google.com/maps?q=Chander+Vihar,+IP+Extension,+Patparganj,+New+Delhi+110092&output=embed"
                className="h-full min-h-[420px] w-full grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-12 max-w-7xl text-center">
          <a href={waLink('Hello BGL!')} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-600 hover:underline">
            Prefer chat? Message us directly on WhatsApp →
          </a>
        </Reveal>
      </section>
    </>
  )
}
