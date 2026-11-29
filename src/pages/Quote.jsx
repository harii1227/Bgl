import { Clock, FileText, ShieldCheck } from 'lucide-react'
import { PageHero } from '../components/blocks'
import { Reveal } from '../components/ui'
import QuoteForm from '../components/QuoteForm'

const perks = [
  { icon: Clock, t: 'Quick response', d: 'Most quotes are shared the same working day.' },
  { icon: FileText, t: 'Itemised pricing', d: 'Freight, local charges and duties shown separately.' },
  { icon: ShieldCheck, t: 'No obligation', d: 'Compare freely. There is no commitment until you book.' },
]

export default function Quote() {
  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title={
          <>
            Tell us about your <span className="text-gold-gradient">cargo</span>
          </>
        }
        text="The more detail you share, the more accurate your quote will be. If you don’t have every number yet, an estimate is fine."
        crumbs={[{ label: 'Get a Quote' }]}
        image="/images/warehouse-racks.jpg"
        show3d
      />
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            {perks.map(({ icon: I, t, d }, i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="flex gap-4 rounded-3xl bg-cream p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-400">
                    <I size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">{t}</h3>
                    <p className="mt-1 text-navy-900/60">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="lg:col-span-8">
            <div className="rounded-[2rem] border border-navy-900/10 bg-white p-8 shadow-[0_40px_80px_-40px_rgba(11,31,58,0.45)] sm:p-12">
              <QuoteForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
