import { useState } from 'react'
import { Send, MessageCircle, Mail, Layers, User, Phone, AtSign, MapPin, Flag, Package, Weight, NotebookPen } from 'lucide-react'
import { company, services, waLink, mailLink } from '../data/site'
import Select from './Select'
import Field from './Field'

const serviceOptions = [
  ...services.map((s) => ({ value: s.title, label: s.title, icon: s.icon, hint: s.tagline })),
  { value: 'Multiple services / not sure', label: 'Multiple services / not sure', icon: Layers, hint: 'We will suggest the right mix' },
]

const initial = {
  name: '',
  phone: '',
  email: '',
  service: 'Sea Freight',
  origin: '',
  destination: '',
  cargo: '',
  weight: '',
  notes: '',
}

function buildMessage(f) {
  return [
    `New quote request – ${company.short}`,
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    `Service: ${f.service}`,
    `From: ${f.origin}`,
    `To: ${f.destination}`,
    f.cargo && `Cargo: ${f.cargo}`,
    f.weight && `Approx. weight: ${f.weight} kg`,
    f.notes && `Notes: ${f.notes}`,
  ]
    .filter(Boolean)
    .join('\n')
}

export default function QuoteForm({ compact = false, defaultService }) {
  const [f, setF] = useState({ ...initial, service: defaultService || initial.service })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  function submit(e, via = 'whatsapp') {
    e.preventDefault()
    const form = e.currentTarget.form || e.currentTarget
    if (!form.reportValidity()) return
    const msg = buildMessage(f)
    const url = via === 'email' ? mailLink(`Quote request – ${f.service}`, msg) : waLink(msg)
    window.open(url, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <form onSubmit={(e) => submit(e, 'whatsapp')} className="grid gap-4 sm:grid-cols-2">
      <Field label="Your name" icon={User} required value={f.name} onChange={set('name')} autoComplete="name" />
      <Field
        label="Mobile number"
        icon={Phone}
        required
        type="tel"
        pattern="[0-9+\s\-]{8,}"
        value={f.phone}
        onChange={set('phone')}
        autoComplete="tel"
      />
      {!compact && (
        <Field className="sm:col-span-2" label="Email address" icon={AtSign} type="email" value={f.email} onChange={set('email')} autoComplete="email" />
      )}
      <Select
        className="sm:col-span-2"
        ariaLabel="Service"
        value={f.service}
        onChange={(v) => setF({ ...f, service: v })}
        options={serviceOptions}
      />
      <Field label="Origin (city / port)" icon={MapPin} required value={f.origin} onChange={set('origin')} />
      <Field label="Destination" icon={Flag} required value={f.destination} onChange={set('destination')} />
      <Field label="Cargo type" icon={Package} value={f.cargo} onChange={set('cargo')} />
      <Field label="Approx. weight (kg)" icon={Weight} inputMode="numeric" value={f.weight} onChange={set('weight')} />
      {!compact && (
        <Field
          textarea
          className="sm:col-span-2"
          label="Dimensions, ready date, Incoterms…"
          icon={NotebookPen}
          value={f.notes}
          onChange={set('notes')}
        />
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button type="submit" className="btn-gold flex-1 justify-center">
          <MessageCircle size={18} /> Send on WhatsApp
        </button>
        <button type="button" onClick={(e) => submit(e, 'email')} className="btn-navy flex-1 justify-center">
          <Mail size={18} /> Send by Email
        </button>
      </div>
      {sent && (
        <p className="flex items-center gap-2 text-sm text-gold-600 sm:col-span-2">
          <Send size={15} /> Your message is ready. Press send in WhatsApp or your email app and our team will reply shortly.
        </p>
      )}
    </form>
  )
}
