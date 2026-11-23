import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import ContactForm from '../../components/forms/ContactForm'
import { site, campuses } from '../../data/site'

export default function ContactPage() {
  const main = campuses[0]

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Menzies College of Nursing & Health for course enquiries, applications and campus appointments."
        path="/contact"
      />
      <PageHero
        eyebrow="Get in touch"
        title="We’re here to help you take the next step."
        description="Ask about a course, request a campus appointment or speak with our team about studying at Menzies."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-5">
              <div className="rounded-[1.5rem] border border-mist bg-white p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-royal" />
                  <div>
                    <h2 className="font-semibold text-navy">Main Office (Spencer Street)</h2>
                    <p className="mt-2 text-sm text-slate">{main.address}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-mist bg-white p-6">
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 text-royal" />
                  <div>
                    <h2 className="font-semibold text-navy">Phone</h2>
                    <a href={`tel:${site.phoneIntl}`} className="mt-2 block text-sm text-slate hover:text-royal">
                      {site.phone}
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-mist bg-white p-6">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 text-royal" />
                  <div>
                    <h2 className="font-semibold text-navy">Email</h2>
                    <a href={`mailto:${site.email}`} className="mt-2 block text-sm text-slate hover:text-royal">
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-mist bg-white p-6">
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 text-royal" />
                  <div>
                    <h2 className="font-semibold text-navy">Operating Hours</h2>
                    <p className="mt-2 text-sm text-slate">{site.hours}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.5rem] bg-navy p-6 text-white">
                <h2 className="font-display text-2xl">Other locations</h2>
                <p className="mt-3 text-sm text-white/70">
                  Perth Campus: Level 7, 251 Adelaide Terrace, Perth WA 6000
                </p>
                <p className="mt-2 text-sm text-white/70">
                  Automotive Practical Workshop: 234–244 Macaulay Road, North Melbourne VIC 3051
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>

        <Reveal>
          <div className="container-premium mt-14 overflow-hidden rounded-[1.75rem] border border-mist">
            <iframe
              title="Menzies Spencer Street Campus map"
              src={main.mapEmbed}
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}
