import { Compass, Eye, HeartHandshake, Scale, ShieldCheck, Target, Users } from 'lucide-react'
import { company, process } from '../data/site'
import { PageHero, CTA } from '../components/blocks'
import { Reveal, SectionHeading, TiltCard } from '../components/ui'

const pillars = [
  { icon: ShieldCheck, t: 'Integrity', d: 'We quote honestly, document correctly and tell you early when something changes.' },
  { icon: HeartHandshake, t: 'Care', d: 'Every consignment is someone’s business or someone’s home. We handle it that way.' },
  { icon: Scale, t: 'Compliance', d: 'Customs, GST and carrier rules are followed to the letter, with nothing left to chance.' },
  { icon: Users, t: 'Partnership', d: 'We work as an extension of your team, not just another vendor on a list.' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Moving goods, <span className="text-gold-gradient">building trust</span>
          </>
        }
        text={`${company.legal} is a freight forwarding and logistics company headquartered in New Delhi, with a branch in Amethi, Uttar Pradesh.`}
        crumbs={[{ label: 'About' }]}
        image="/images/port-cranes.jpg"
      />

      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title="A fresh name with a clear promise" />
            <Reveal delay={0.1}>
              <div className="relative mt-10 h-80 overflow-hidden rounded-[2rem]">
                <img src="/images/sea-freight.jpg" alt="Container ship at sea" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                <p className="absolute bottom-6 left-6 font-display text-xl font-bold text-white">
                  Est. {company.founded} · New Delhi
                </p>
              </div>
            </Reveal>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-navy-900/70">
            <Reveal>
              <p>
                BGL was founded in {company.founded} on a simple idea: businesses deserve a logistics partner that
                takes ownership. Too often, a single shipment is split between a freight agent, a customs broker, a
                transporter and a warehouse, and nobody is answerable when something slips.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                We bring those pieces together. Sea freight, air freight, customs clearance, inland transport,
                warehousing and relocation are planned and run by one team, with one point of contact and one
                transparent invoice.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                From our head office in East Delhi and our branch in Amethi, we serve exporters, importers,
                manufacturers, traders and families across North India and beyond.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              t: 'Our Mission',
              d: 'To make domestic and international shipping simple, reliable and transparent for every client, from a first-time exporter to an established manufacturer.',
            },
            {
              icon: Eye,
              t: 'Our Vision',
              d: 'To be counted among India’s most trusted logistics partners, known as much for integrity and service as for speed and price.',
            },
          ].map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1}>
              <TiltCard className="h-full overflow-hidden rounded-[2rem] bg-navy-900 p-10 text-white">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-500/20 blur-2xl" />
                <I size={40} className="relative text-gold-400" strokeWidth={1.4} />
                <h3 className="relative mt-6 text-3xl font-bold">{t}</h3>
                <p className="relative mt-4 text-lg leading-relaxed text-white/70">{d}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow="Our values" title="What we stand for" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: I, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="group h-full rounded-3xl border border-navy-900/10 p-8 transition hover:-translate-y-2 hover:border-gold-500 hover:shadow-xl">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-500/15 text-gold-600 transition group-hover:bg-navy-900 group-hover:text-gold-400">
                    <I size={26} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-navy-900">{t}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/60">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 px-6 py-28 text-white">
        <div className="bg-grid absolute inset-0" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading dark center eyebrow="Leadership" title="The people behind BGL" />
          <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
            {company.directors.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.1}>
                <TiltCard className="glass rounded-3xl p-8 text-center">
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 font-display text-3xl font-extrabold text-navy-950">
                    {d.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{d.name}</h3>
                  <p className="mt-1 font-semibold uppercase tracking-[0.2em] text-gold-400">{d.role}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow="How we work" title="A process you can see" />
          <div className="mt-16 grid gap-6 md:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl bg-cream p-8">
                  <span className="font-display text-6xl font-extrabold text-gold-500/30">{p.step}</span>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/60">{p.text}</p>
                  <Compass className="absolute right-6 top-8 text-navy-900/10" size={40} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
