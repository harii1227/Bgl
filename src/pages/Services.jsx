import { services } from '../data/site'
import { PageHero, ServiceCard, CTA } from '../components/blocks'
import { SectionHeading } from '../components/ui'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Every link of your <span className="text-gold-gradient">supply chain</span>
          </>
        }
        text="Six specialised services that work on their own or together as one managed logistics solution, across India and worldwide."
        crumbs={[{ label: 'Services' }]}
        image="/images/customs-clearance.jpg"
        show3d
      />
      <section className="bg-cream px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we offer"
            title="Choose a service, or let us combine them"
            text="Most clients start with one need, such as a freight booking or a customs filing, and then hand over more once they see how smoothly it runs."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} i={i} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
