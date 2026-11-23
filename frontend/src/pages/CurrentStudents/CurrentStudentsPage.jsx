import { BookOpen, CalendarCheck, FileText, LifeBuoy, Shield, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { site } from '../../data/site'

const quickLinks = [
  {
    title: 'Forms and documents',
    description: 'Handbooks, enrolment forms, assessment requests and financial forms.',
    to: '/students/forms',
    icon: FileText,
  },
  {
    title: 'Student support',
    description: 'Academic, welfare, LLN, accessibility and referral information.',
    to: '/students/support',
    icon: LifeBuoy,
  },
  {
    title: 'Policies & terms',
    description: 'Attendance, assessment, fees, conduct and complaints policies.',
    to: '/students/terms',
    icon: Shield,
  },
  {
    title: 'Fees information',
    description: 'Indicative fees, price lists and payment guidance.',
    to: '/students/fees',
    icon: BookOpen,
  },
]

export default function CurrentStudentsPage() {
  return (
    <>
      <SEO
        title="Current Students"
        description="Student hub for Menzies College: Canvas login, placement booking, forms, support and policies."
        path="/current-students"
      />

      <PageHero
        eyebrow="Current Students"
        title="Student hub"
        description="Access learning systems, placement tools and college resources. This page is an information hub—not a login portal."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Current Students' },
        ]}
        image="/img/site/photo-1522202176988-66273c2fd55f.jpg"
        dark={false}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <p className="max-w-2xl text-sm text-slate">
              Use the external links below to sign in to Canvas or book placement. For forms, support
              and policies, use the quick links—content is updated through the college’s published
              documents rather than announcements on this page.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal delay={0.05}>
              <article className="flex h-full flex-col rounded-[1.75rem] bg-navy p-8 text-white shadow-lift">
                <BookOpen className="h-8 w-8 text-gold" />
                <h2 className="mt-6 font-display text-2xl">Canvas LMS</h2>
                <p className="mt-4 flex-1 text-sm text-white/75">
                  Access course materials, announcements from your trainers, assessments and learning
                  activities through the Menzies Canvas site.
                </p>
                <Button href={site.canvas} external variant="coral" className="mt-8 w-fit">
                  <ExternalLink className="h-4 w-4" />
                  Log in to Canvas
                </Button>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="flex h-full flex-col rounded-[1.75rem] border border-mist bg-white p-8 shadow-soft">
                <CalendarCheck className="h-8 w-8 text-royal" />
                <h2 className="mt-6 font-display text-2xl text-navy">Placement booking</h2>
                <p className="mt-4 flex-1 text-sm text-slate">
                  Students in programs with workplace placement use the placement portal to view
                  requirements and manage booking information.
                </p>
                <Button href={site.placement} external variant="primary" className="mt-8 w-fit">
                  <ExternalLink className="h-4 w-4" />
                  Open placement portal
                </Button>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium">
          <Reveal>
            <p className="eyebrow">Quick links</p>
            <h2 className="display-title mt-4">College resources</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {quickLinks.map((link, index) => (
              <Reveal key={link.to} delay={index * 0.05}>
                <Link
                  to={link.to}
                  className="group flex h-full flex-col rounded-[1.5rem] bg-white p-7 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <link.icon className="h-6 w-6 text-royal" />
                  <h3 className="mt-4 font-display text-xl text-navy group-hover:text-royal">
                    {link.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm text-slate">{link.description}</p>
                  <span className="mt-4 text-sm font-semibold text-navy">Open →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium text-center">
          <Reveal>
            <h2 className="display-title">Need help?</h2>
            <p className="mx-auto mt-4 max-w-lg text-slate">
              Contact student services on {site.phone} or {site.email} during {site.hours}.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="dark">
                Contact page
              </Button>
              <Button href={`mailto:${site.email}`} variant="secondary">
                Email support
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
