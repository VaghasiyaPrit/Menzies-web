import { Download, FileText, Mail } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/common/Button'
import { site } from '../../data/site'

const steps = [
  {
    title: 'Choose a course',
    text: 'Explore the course catalogue and identify the pathway that matches your goals.',
  },
  {
    title: 'Review eligibility requirements',
    text: 'Check academic, English language and any course-specific entry criteria before applying.',
  },
  {
    title: 'Complete the application',
    text: 'Fill in the domestic or international application form and any required genuine student documentation.',
  },
  {
    title: 'Submit required documents',
    text: 'Send your completed forms and supporting documents to the college admissions email.',
  },
  {
    title: 'Await the college’s response',
    text: 'The admissions team will review your application and advise next steps. Processing times vary.',
  },
]

const packs = [
  {
    title: 'Prospective Student Application and Enrolment Pack',
    description: 'Overview pack for prospective applicants starting the enrolment journey.',
  },
  {
    title: 'Domestic Student Application Form',
    description: 'Application form for domestic student applicants.',
  },
  {
    title: 'International Student Application Form',
    description: 'Application form for international student applicants.',
  },
  {
    title: 'Genuine Student Test Form',
    description: 'Genuine student assessment documentation used during application.',
  },
  {
    title: 'Diploma of Nursing Genuine Student Test Form',
    description: 'Required for HLT54121 Diploma of Nursing applicants only.',
  },
]

export default function ApplyPage() {
  return (
    <>
      <SEO
        title="Apply Now"
        description="Start your application to Menzies College of Nursing & Health. Download application forms and submit documents to admissions."
        path="/apply"
      />
      <PageHero
        eyebrow="Admissions"
        title="Apply with clarity and confidence."
        description="Follow the application steps, download the relevant forms, and submit your documents to the college for review."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Apply Now' },
        ]}
        image="/img/site/photo-1434030216411-0b793f4b4173.jpg"
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/courses" variant="coral">
            Find Your Course
          </Button>
          <Button href={`mailto:${site.email}`} variant="ghost">
            Email Admissions
          </Button>
        </div>
      </PageHero>

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <p className="eyebrow">Application process</p>
            <h2 className="display-title mt-4 max-w-2xl">Five clear steps to begin.</h2>
            <p className="mt-4 max-w-2xl text-slate">
              We do not publish guaranteed processing times or admission outcomes. Each application is
              assessed individually against course and regulatory requirements.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="h-full rounded-[1.5rem] border border-mist bg-white p-5 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-xl text-navy">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium">
          <Reveal>
            <p className="eyebrow">Application documents</p>
            <h2 className="display-title mt-4">Download the forms you need.</h2>
            <p className="mt-4 max-w-2xl text-slate">
              Original application documents are available from the college apply page. Please forward
              completed Application and Genuine Student Test forms with supporting documents to{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-navy">
                {site.email}
              </a>
              .
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {packs.map((pack, index) => (
              <Reveal key={pack.title} delay={index * 0.04}>
                <article className="flex h-full flex-col justify-between rounded-[1.5rem] bg-white p-6 shadow-soft">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-gold">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-navy">{pack.title}</h3>
                      <p className="mt-2 text-sm text-slate">{pack.description}</p>
                    </div>
                  </div>
                  <a
                    href="https://menzies.vic.edu.au/apply-now-main-page/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal"
                  >
                    <Download className="h-4 w-4" />
                    Open official document source
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-[1.75rem] bg-navy p-8 text-white md:flex md:items-center md:justify-between md:gap-8">
              <div>
                <h3 className="font-display text-3xl">Need help choosing a pathway?</h3>
                <p className="mt-3 max-w-xl text-white/70">
                  Contact admissions before applying if you need guidance on course suitability or
                  document requirements.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
                <Button href={`mailto:${site.email}`} variant="coral">
                  <Mail className="h-4 w-4" />
                  Email {site.email}
                </Button>
                <Button to="/contact" variant="ghost">
                  Contact form
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
