import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { site } from '../../data/site'

export default function WelcomePage() {
  return (
    <>
      <SEO
        title="Welcome to Menzies"
        description="Menzies College of Nursing & Health delivers practical, career-focused vocational education across Melbourne and Perth."
        path="/about/welcome"
      />

      <PageHero
        eyebrow="About Us"
        title="Welcome to Menzies"
        description="Learn today for a stronger tomorrow—with industry-focused training, dedicated trainers and facilities built for professional outcomes."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about/welcome' },
          { label: 'Welcome' },
        ]}
        image="/img/site/photo-1559839734-2b71ea197ec2.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow">Our college</p>
            <h2 className="display-title mt-4">A trusted name in health and vocational education</h2>
            <div className="prose-premium mt-6 space-y-4 text-slate">
              <p>
                Menzies College of Nursing & Health ({site.legalName}, trading as {site.tradingName})
                is an accredited training organisation with a strong educational presence across
                Melbourne and Perth. We are committed to helping students meet their future goals through
                practical, career-focused learning.
              </p>
              <p>
                Our approach combines quality training and assessment, dedicated trainers and
                assessors, and continuously developing facilities. Students learn in a supportive
                environment that values cultural diversity, professional standards and real workplace
                readiness.
              </p>
              <p>
                Programs span nursing, dental technology, aged care, community services, pathology and
                automotive qualifications—each designed to connect classroom learning with industry
                practice and placement experiences where required.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/about/why-choose" variant="dark">
                Why choose Menzies
              </Button>
              <Button to="/courses" variant="secondary">
                Explore courses
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src="/img/site/photo-1576091160550-2173dba999ef.jpg"
                  alt="Students learning in a healthcare training environment"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 max-w-xs rounded-3xl bg-navy p-6 text-white shadow-lift md:right-[-1.5rem]">
                <p className="font-display text-3xl text-gold">RTO {site.rto}</p>
                <p className="mt-2 text-sm text-white/70">CRICOS {site.cricos}</p>
                <p className="mt-1 text-xs text-white/55">Registered training organisation</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium text-center">
          <Reveal>
            <h2 className="display-title">Begin your journey with Menzies</h2>
            <p className="mx-auto mt-5 max-w-xl text-slate">
              Whether you are a domestic learner, international student or industry partner, we welcome
              you to explore our campuses, courses and support services.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/apply" variant="coral">
                Apply now
              </Button>
              <Button to="/about/campuses" variant="secondary">
                View campuses
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
