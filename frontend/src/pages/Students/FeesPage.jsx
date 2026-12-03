import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { site } from '../../data/site'

export default function FeesPage() {
  return (
    <>
      <SEO
        title="Fees"
        description="Fees, payments and refunds information for Menzies College students."
        path="/students/fees"
      />

      <PageHero
        eyebrow="Students"
        title="Fees and payments"
        description="Payment and refund guidance for your course, campus and enrolment."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Fees' },
        ]}
        image="/img/site/photo-1554224155-6726b3ff858f.jpg"
        dark={false}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="eyebrow">Payments</p>
            <h2 className="display-title mt-4">Payment and refunds</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate md:text-base">
              <p>
                Payment arrangements, due dates and accepted methods are outlined in the Fees and
                Payments policy and your enrolment documentation.
              </p>
              <p>
                Refund requests must be submitted using the Application for Refund of Fees Form and
                assessed according to the college Refunds policy.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/students/forms" variant="dark">
                Financial forms
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="rounded-[1.75rem] border border-mist bg-white p-8 shadow-soft md:p-10">
              <h3 className="font-display text-2xl text-navy md:text-3xl">Need a fee quote?</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate md:text-base">
                Contact admissions with your course and preferred intake. We will confirm tuition,
                enrolment and material fees for your circumstances.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-navy">
                <li>
                  <span className="text-slate">Phone:</span>{' '}
                  <a href={`tel:${site.phone}`} className="font-semibold text-royal hover:underline">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <span className="text-slate">Email:</span>{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold text-royal hover:underline"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
              <div className="mt-8">
                <Button to="/contact" variant="coral">
                  Enquire about fees
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  )
}