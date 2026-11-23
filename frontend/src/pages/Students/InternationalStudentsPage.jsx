import { Link } from 'react-router-dom'
import { ExternalLink, MapPin, Home, Plane } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import Accordion from '../../components/common/Accordion'
import { site } from '../../data/site'

const HANDBOOK_URL =
  'https://menzies.vic.edu.au/wp-content/uploads/2026/09/International-Student-Handbook-Ver-9.pdf'

const accommodationOptions = [
  { type: 'Hostels', range: '$90–$150 per week', note: 'Approximate range from handbook; costs may vary.' },
  { type: 'Shared accommodation', range: '$85–$215 per week', note: 'Approximate range from handbook; costs may vary.' },
  { type: 'Homestay', range: '$300–$500 per week', note: 'Approximate range from handbook; costs may vary.' },
  { type: 'Rental (private)', range: '$165–$440 per week', note: 'Approximate range from handbook; costs may vary.' },
]

const faqs = [
  {
    q: 'Why study at Menzies College?',
    a: 'Menzies offers industry-focused vocational training in nursing, dental health, aged care, community services, pathology and automotive, with practical facilities in Melbourne and Perth. International students benefit from structured support, clear enrolment processes and access to the International Student Handbook.',
  },
  {
    q: 'What is CRICOS and how does it relate to my enrolment?',
    a: `Menzies is registered on CRICOS (${site.cricos}) to deliver approved courses to overseas students in Australia. Your offer letter and Confirmation of Enrolment (CoE) will specify your course and campus details in line with CRICOS requirements.`,
  },
  {
    q: 'How do I apply as an international student?',
    a: 'Review course entry requirements, complete the International Student Application Form and submit supporting documents as outlined in the application pack. Our admissions team will assess your application and advise next steps, including any Pre-Training Review or English language requirements.',
  },
  {
    q: 'Is airport pickup available?',
    a: 'Airport pickup may be arranged for arriving students. A pickup fee applies as described in the International Student Handbook. Contact the college before travel to confirm arrangements and fees.',
  },
  {
    q: 'Where can I find living cost information?',
    a: 'Living expenses depend on your lifestyle, accommodation choice and location. Use official Study Australia guidance for typical cost ranges, and refer to the International Student Handbook for Menzies-specific accommodation estimates.',
  },
]

export default function InternationalStudentsPage() {
  return (
    <>
      <SEO
        title="International Students"
        description="Study in Melbourne with Menzies College. Accommodation guidance, living costs, application information and the International Student Handbook."
        path="/students/international-students"
      />

      <PageHero
        eyebrow="Students"
        title="International Students"
        description="Study in Melbourne with nationally recognised training, practical learning environments and dedicated student support. CRICOS registration enables approved delivery to overseas students in Australia."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'International Students' },
        ]}
        image="/img/site/photo-1506973035872-a4ec16b8e8d9.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="eyebrow">Why Menzies</p>
            <h2 className="display-title mt-4">Why study at Menzies?</h2>
            <div className="prose-premium mt-6 space-y-4 text-slate">
              <p>
                Menzies College of Nursing & Health delivers vocational education shaped around workplace
                practice, professional standards and student support. International students learn in
                modern simulation, laboratory and workshop environments close to Melbourne’s transport,
                healthcare networks and cultural life.
              </p>
              <p>
                Programs span nursing, dental technology, aged care, community services, pathology and
                automotive pathways. You will study with experienced trainers and assessors who connect
                classroom learning with industry expectations, including placement preparation where
                required by your qualification.
              </p>
              <p className="text-sm text-navy">
                RTO {site.rto} · CRICOS {site.cricos}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[1.75rem] border border-mist bg-white p-8 shadow-soft">
              <h3 className="font-display text-2xl text-navy">International Student Handbook</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate">
                Download the handbook for detailed information on studying, living in Australia, student
                obligations, fees, support services and accommodation guidance.
              </p>
              <div className="mt-6">
                <Button href={HANDBOOK_URL} external variant="primary">
                  Download Handbook (PDF)
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">Melbourne</p>
              <h2 className="display-title mt-4">Your guide to studying in Melbourne</h2>
              <p className="mt-5 text-slate">
                Melbourne is a major education city with strong public transport, healthcare services and
                a diverse international student community. Plan your budget, accommodation and orientation
                before arrival so you can focus on your studies from day one.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal delay={0.05}>
              <article className="rounded-[1.5rem] bg-white p-7 shadow-soft">
                <MapPin className="h-6 w-6 text-royal" />
                <h3 className="mt-4 font-display text-xl text-navy">Campus locations</h3>
                <p className="mt-3 text-sm text-slate">
                  Training is delivered from our Spencer Street campus in West Melbourne, automotive
                  workshops in North Melbourne, and selected programs in Perth. See{' '}
                  <Link to="/about/campuses" className="font-semibold text-royal hover:underline">
                    our campuses
                  </Link>{' '}
                  for addresses and maps.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="rounded-[1.5rem] bg-white p-7 shadow-soft">
                <ExternalLink className="h-6 w-6 text-royal" />
                <h3 className="mt-4 font-display text-xl text-navy">Study Melbourne resources</h3>
                <p className="mt-3 text-sm text-slate">
                  Explore city guides, events and student services through Study Melbourne.
                </p>
                <a
                  href={site.studyMelbourne}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-semibold text-royal hover:underline"
                >
                  Visit Study Melbourne
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Living costs</p>
            <h2 className="display-title mt-4">Budgeting for life in Australia</h2>
            <p className="mt-5 text-slate">
              Living costs vary by accommodation type, lifestyle and personal circumstances. Averages
              published by government sources are indicative only—your actual expenses may be higher or
              lower.
            </p>
            <p className="mt-4 text-slate">
              For official guidance on typical living expenses, refer to Study Australia:
            </p>
            <div className="mt-6">
              <Button href={site.livingCosts} external variant="secondary">
                Living costs in Australia
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[1.75rem] bg-navy p-8 text-white">
              <Home className="h-7 w-7 text-gold" />
              <h3 className="mt-4 font-display text-2xl">Accommodation options</h3>
              <p className="mt-3 text-sm text-white/75">
                Approximate weekly ranges from the International Student Handbook. Actual rent and fees
                may vary by provider, location and season.
              </p>
              <ul className="mt-6 space-y-4">
                {accommodationOptions.map((item) => (
                  <li
                    key={item.type}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    <span className="font-semibold text-white">{item.type}</span>
                    <span className="mt-1 block text-gold">{item.range}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-[1.75rem] border border-mist bg-lavender/40 p-8 md:flex-row md:items-center md:justify-between">
              <div className="flex gap-4">
                <Plane className="h-8 w-8 shrink-0 text-royal" />
                <div>
                  <h3 className="font-display text-xl text-navy">Airport pickup</h3>
                  <p className="mt-2 max-w-xl text-sm text-slate">
                    Pre-arranged airport pickup may be available for international arrivals. A pickup fee
                    applies—confirm details and costs with the college before you travel.
                  </p>
                </div>
              </div>
              <Button href={`mailto:${site.email}`} variant="dark">
                Contact us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Apply</p>
            <h2 className="display-title mt-4">Application information</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate">
              <p>
                Start by choosing your course and reviewing entry requirements on our courses pages.
                Complete the International Student Application Form and provide certified copies of
                identity, academic and English language evidence where required.
              </p>
              <p>
                Successful applicants receive a formal offer. Accept your offer and meet payment and
                documentation requirements to receive your Confirmation of Enrolment (CoE) for visa
                purposes.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/apply" variant="coral">
                Apply now
              </Button>
              <Button to="/students/forms" variant="secondary">
                Application forms
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">FAQs</p>
            <h2 className="display-title mt-4">Common questions</h2>
            <div className="mt-6">
              <Accordion items={faqs} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-navy text-white">
        <div className="container-premium text-center">
          <Reveal>
            <h2 className="display-title mx-auto max-w-2xl">Ready to take the next step?</h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">
              Apply online or speak with our team about courses, intake dates and support for
              international students.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/apply" variant="coral">
                Start your application
              </Button>
              <Button href={`mailto:${site.email}`} variant="ghost">
                Email {site.email}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
