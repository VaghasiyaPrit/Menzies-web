import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { site } from '../../data/site'
import { documents } from '../../data/documents'

const DOMESTIC_FEES_PDF =
  documents.find((d) => d.id === 'domestic-fees-2026')?.url ??
  'https://menzies.vic.edu.au/wp-content/uploads/2026/03/Domestic-2026-Menzies-Institute-of-Technology-Price-List-180326.pdf'

const melbourneIndicativeTuition = [
  { course: 'Diploma of Nursing (HLT54121)', tuition: 26500 },
  { course: 'Certificate III in Individual Support', tuition: 3500 },
  { course: 'Certificate IV in Ageing Support', tuition: 4300 },
  { course: 'Diploma of Community Services', tuition: 12000 },
  { course: 'Diploma of Dental Technology', tuition: 21000 },
  { course: 'Certificate III in Automotive (Mechanical / Electrical)', tuition: 8900 },
  { course: 'Certificate IV and Diploma of Automotive', tuition: 4000 },
]

function formatAud(amount) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function FeesPage() {
  return (
    <>
      <SEO
        title="Fees"
        description="Course fees at Menzies College vary by qualification and intake. View indicative domestic Melbourne tuition from the 2026 price list and payment information."
        path="/students/fees"
      />

      <PageHero
        eyebrow="Students"
        title="Fees and payments"
        description="Fees depend on your course, campus, intake and student type. The figures below are verified indicative domestic tuition amounts for Melbourne delivery from the 2026 price list."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Fees' },
        ]}
        image="/img/site/photo-1554224155-6726b3ff858f.jpg"
        dark={false}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium max-w-4xl">
          <Reveal>
            <p className="text-sm leading-relaxed text-slate">
              International student fees, enrolment fees, material fees and other charges are published
              separately and may differ from domestic schedules. Always refer to your offer letter and
              the current price list for the fees that apply to your enrolment.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-mist bg-white shadow-soft">
              <div className="border-b border-mist bg-lavender/50 px-6 py-4">
                <h2 className="font-display text-xl text-navy">
                  Domestic Melbourne — indicative tuition (2026)
                </h2>
                <p className="mt-1 text-xs text-slate">Tuition component only; subject to change.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-mist bg-ivory/80 text-xs uppercase tracking-wider text-navy">
                      <th className="px-6 py-4 font-semibold">Course</th>
                      <th className="px-6 py-4 font-semibold">Indicative tuition (AUD)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {melbourneIndicativeTuition.map((row, index) => (
                      <tr
                        key={row.course}
                        className={index % 2 === 0 ? 'bg-white' : 'bg-ivory/40'}
                      >
                        <td className="px-6 py-4 text-navy">{row.course}</td>
                        <td className="px-6 py-4 font-semibold text-royal">
                          {formatAud(row.tuition)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-mist px-6 py-4 text-xs text-slate">
                Figures sourced from the Domestic 2026 Price List (Melbourne). Fees are subject to
                change without notice. Government subsidies, concessions and payment plans may affect
                your final amount—confirm at enrolment.
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              <Button href={DOMESTIC_FEES_PDF} external variant="primary">
                Download full 2026 price list (PDF)
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Payments</p>
            <h2 className="display-title mt-4">Payment and refunds</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate">
              <p>
                Payment arrangements, due dates and accepted methods are outlined in the Fees and
                Payments policy and your enrolment documentation. Use authorised forms for credit card
                payments where required.
              </p>
              <p>
                Refund requests must be submitted using the Application for Refund of Fees Form and
                assessed according to the college Refunds policy and applicable legislative requirements
                for international students where relevant.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/students/forms" variant="dark">
                Financial forms
              </Button>
              <Button to="/students/terms" variant="secondary">
                Fees & refund policies
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="rounded-[1.75rem] bg-white p-8 shadow-soft">
              <h3 className="font-display text-2xl text-navy">Need a fee quote?</h3>
              <p className="mt-4 text-sm text-slate">
                Contact our team with your chosen course and preferred intake. We will confirm tuition,
                enrolment and material fees that apply to your circumstances.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-navy">
                <li>
                  <span className="text-slate">Phone:</span>{' '}
                  <a href={`tel:${site.phone}`} className="font-semibold text-royal hover:underline">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <span className="text-slate">Email:</span>{' '}
                  <a href={`mailto:${site.email}`} className="font-semibold text-royal hover:underline">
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
