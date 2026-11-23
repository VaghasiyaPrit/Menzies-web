import {
  BookOpen,
  HeartHandshake,
  Landmark,
  Accessibility,
  GraduationCap,
  Wallet,
  Home,
} from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { site } from '../../data/site'

const supportAreas = [
  {
    title: 'Language, literacy and numeracy (LLN)',
    icon: BookOpen,
    text: 'If you need help with reading, writing, numeracy or English language skills for vocational study, speak with student services early. LLN support can include referral to appropriate resources and guidance on meeting course requirements.',
  },
  {
    title: 'Academic support',
    icon: GraduationCap,
    text: 'Trainers and student services can help you understand assessment requirements, manage study load and connect with learning strategies suited to your program.',
  },
  {
    title: 'Disability and accessibility',
    icon: Accessibility,
    text: 'Menzies aims to provide reasonable adjustments for students with disability or health conditions that affect learning. Contact us before or during enrolment to discuss your needs and documentation requirements.',
  },
  {
    title: 'Study skills',
    icon: Landmark,
    text: 'Build confidence with note-taking, time management, academic integrity and preparation for placement or workplace learning. Support includes orientation to Canvas and college systems.',
  },
  {
    title: 'Welfare and wellbeing',
    icon: HeartHandshake,
    text: 'Student welfare information covers safe study environments, attendance expectations and referral pathways when personal circumstances affect your studies.',
  },
  {
    title: 'Counselling referrals',
    icon: HeartHandshake,
    text: 'The college can provide information and referrals to external counselling and community services. These services are confidential and independent of the college where provided by third parties.',
  },
  {
    title: 'Accommodation guidance',
    icon: Home,
    text: 'International and relocating students can access accommodation guidance in the International Student Handbook, including approximate cost ranges and tips for finding safe housing.',
  },
  {
    title: 'Financial guidance',
    icon: Wallet,
    text: 'For fee payments, refunds and hardship questions, refer to the Fees and Payments and Refunds policies. Use published financial forms and contact the college for account enquiries.',
  },
]

export default function SupportPage() {
  return (
    <>
      <SEO
        title="Student Support Services"
        description="Academic, LLN, disability, welfare, counselling referrals, accommodation and financial guidance for Menzies College students."
        path="/students/support"
      />

      <PageHero
        eyebrow="Students"
        title="Student support services"
        description="Support is part of the Menzies experience—from orientation and study skills to welfare referrals and accessibility adjustments."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Student Support' },
        ]}
        image="/img/site/photo-1523240795612-9a054b0db644.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">How we help</p>
              <h2 className="display-title mt-4">Support across your student journey</h2>
              <p className="mt-5 text-slate">
                Enrolled students can access information and referrals through student services during
                office hours ({site.hours}). For urgent health or safety matters, use emergency services
                (000 in Australia) first.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-2">
            {supportAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 0.04}>
                <article className="h-full rounded-[1.75rem] border border-mist bg-white p-7 shadow-soft">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender text-royal">
                    <area.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-xl text-navy">{area.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{area.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy text-white">
        <div className="container-premium grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="display-title">Related resources</h2>
            <p className="mt-5 text-white/70">
              Forms, handbooks and policies complement the support services above. Current students can
              also access Canvas and placement booking portals.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-wrap gap-4">
              <Button to="/students/forms" variant="coral">
                Forms & documents
              </Button>
              <Button to="/students/terms" variant="ghost">
                Policies
              </Button>
              <Button to="/current-students" variant="ghost">
                Student hub
              </Button>
              <Button to="/students/international-students" variant="ghost">
                International handbook
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium text-center">
          <Reveal>
            <h2 className="display-title">Talk to student services</h2>
            <p className="mx-auto mt-4 max-w-lg text-slate">
              Call {site.phone} or email {site.email} for support enquiries.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href={`tel:${site.phone}`} variant="dark">
                Call us
              </Button>
              <Button href={`mailto:${site.email}`} variant="secondary">
                Email us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
