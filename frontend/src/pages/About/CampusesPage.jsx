import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/common/Button'
import { campuses, site } from '../../data/site'

export default function CampusesPage() {
  return (
    <>
      <SEO
        title="Our Campuses"
        description="Visit Menzies campuses in West Melbourne and Perth for training sessions and practical demonstration / simulation practical sessions."
        path="/about/campuses"
      />
      <PageHero
        eyebrow="Locations"
        title="Campuses designed for practical learning."
        description="Train in modern learning environments across Melbourne and Perth, with specialised workshops and laboratories."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about/welcome' },
          { label: 'Our Campuses' },
        ]}
        image="/img/site/photo-1497366216548-37526070297c.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium space-y-20">
          {campuses.map((campus, index) => (
            <Reveal key={campus.id}>
              <article
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="overflow-hidden rounded-[2rem]">
                  <img
                    src={campus.image}
                    alt={campus.name}
                    className="aspect-[5/4] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="eyebrow">
                    {campus.city}, {campus.state}
                  </p>
                  <h2 className="mt-3 font-display text-3xl text-navy md:text-4xl">{campus.name}</h2>
                  <p className="mt-4 text-slate">{campus.address}</p>
                  {campus.phone && (
                    <p className="mt-2 text-sm text-navy">Phone: {campus.phone}</p>
                  )}
                  <ul className="mt-6 space-y-2">
                    {campus.facilities.map((item) => (
                      <li key={item} className="text-sm text-navy before:mr-2 before:text-royal before:content-['•']">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 overflow-hidden rounded-2xl border border-mist">
                    <iframe
                      title={`${campus.name} map`}
                      src={campus.mapEmbed}
                      className="h-56 w-full"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-premium flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl">Plan a campus visit</h2>
            <p className="mt-2 text-white/70">
              Operating hours: {site.hours}. Call {site.phone} to arrange an appointment.
            </p>
          </div>
          <Button to="/contact" variant="coral">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  )
}
