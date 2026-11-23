import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import Accordion from '../../components/common/Accordion'
import { documents, policies } from '../../data/documents'

const handbookDocs = documents.filter((d) => d.category === 'Student Handbooks')

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms and Conditions"
        description="Menzies College policy summaries for attendance, fees, conduct, complaints, admissions and more. Full handbooks contain authoritative policy text."
        path="/students/terms"
      />

      <PageHero
        eyebrow="Students"
        title="Terms, conditions and policies"
        description="The summaries below introduce key institutional policies. For legally authoritative wording, refer to the full student handbooks and published policy documents."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Terms and Conditions' },
        ]}
        image="/img/site/photo-1589829085413-56de944ae491.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium max-w-3xl">
          <Reveal>
            <div className="rounded-[1.5rem] border border-gold/40 bg-lavender/30 p-6 text-sm text-slate">
              <strong className="text-navy">Important:</strong> Policy summaries on this page are for
              convenience only. The full International Student Handbook and other published handbooks
              contain the complete, authoritative terms that apply to your enrolment.
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="display-title mt-12">Policy library</h2>
            <div className="mt-8">
              <Accordion items={policies} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium">
          <Reveal>
            <p className="eyebrow">Handbooks</p>
            <h2 className="display-title mt-4">Full handbooks and policy documents</h2>
            <p className="mt-4 max-w-2xl text-slate">
              Download student handbooks for comprehensive policy text, student obligations and
              procedural detail.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {handbookDocs.map((doc, index) => (
              <Reveal key={doc.id} delay={index * 0.05}>
                <article className="rounded-[1.5rem] bg-white p-6 shadow-soft">
                  <h3 className="font-display text-xl text-navy">{doc.name}</h3>
                  <p className="mt-3 text-sm text-slate">{doc.description}</p>
                  <div className="mt-6">
                    <Button href={doc.url} external variant="dark">
                      Open handbook
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Button to="/students/forms" variant="secondary">
                Browse all forms & documents
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
