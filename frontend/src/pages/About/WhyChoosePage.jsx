import {
  Award,
  BookOpen,
  Briefcase,
  HeartHandshake,
  Sparkles,
  Users,
  MapPinned,
} from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { site } from '../../data/site'

const strengths = [
  {
    title: 'Industry-focused qualifications',
    text: 'Nationally recognised vocational pathways shaped around workplace practice and professional standards.',
    icon: Award,
  },
  {
    title: 'Experienced trainers',
    text: 'Learn with dedicated teachers, trainers and assessors who bring practical industry insight into every program.',
    icon: Users,
  },
  {
    title: 'Practical training',
    text: 'Simulation labs, workshops and placement experiences help convert knowledge into job-ready capability.',
    icon: Sparkles,
  },
  {
    title: 'Student support',
    text: 'Academic, welfare and learning support services designed to help students stay on track.',
    icon: HeartHandshake,
  },
  {
    title: 'Purpose-built facilities',
    text: 'Training environments across nursing, dental, pathology, aged care and automotive disciplines.',
    icon: BookOpen,
  },
  {
    title: 'Career-focused pathways',
    text: 'Clear routes into healthcare and trades careers, with guidance for domestic and international students.',
    icon: Briefcase,
  },
  {
    title: 'Melbourne & Perth delivery',
    text: 'Study close to industry networks with campus locations designed for access and practical training.',
    icon: MapPinned,
  },
]

export default function WhyChoosePage() {
  return (
    <>
      <SEO
        title="Why Choose Menzies"
        description="Discover Menzies College strengths: practical training, experienced trainers, student support and nationally recognised qualifications."
        path="/about/why-choose"
      />

      <PageHero
        eyebrow="About Us"
        title="Why choose Menzies?"
        description="Built for capability, confidence and career momentum—in health, community services and automotive trades."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about/welcome' },
          { label: 'Why Choose Menzies' },
        ]}
        image="/img/site/photo-1576091160399-112ba8d25d1d.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium max-w-3xl">
          <Reveal>
            <p className="eyebrow">Registration</p>
            <p className="mt-4 text-slate">
              Menzies Institute of Technology Pty Ltd is a registered training organisation (RTO{' '}
              {site.rto}) regulated by the Australian Skills Quality Authority (ASQA). We are also
              registered on CRICOS ({site.cricos}) for delivery to overseas students in approved
              courses. Verify registration details on the national training register and CRICOS
              database when making enrolment decisions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Our strengths</p>
              <h2 className="display-title mt-4">What sets the Menzies experience apart</h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {strengths.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="h-full rounded-[1.75rem] bg-white p-7 shadow-soft">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy text-white">
        <div className="container-premium text-center">
          <Reveal>
            <h2 className="display-title">See Menzies in person</h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">
              Tour our Melbourne and Perth campuses and explore the course that matches your career
              goals.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/about/campuses" variant="coral">
                Our campuses
              </Button>
              <Button to="/contact" variant="ghost">
                Contact us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
