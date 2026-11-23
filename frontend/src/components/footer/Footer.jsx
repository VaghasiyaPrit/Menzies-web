import { Link } from 'react-router-dom'
import { Share2, Mail, Phone, MapPin } from 'lucide-react'
import { footerNav } from '../../data/navigation'
import { site } from '../../data/site'
import { useProgrammes } from '../../hooks/useProgrammes'

export default function Footer() {
  const { programmes } = useProgrammes()
  const courseLinks = programmes.map((programme) => ({
    label: programme.title,
    path: `/courses/${programme.slug}`,
  }))

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="container-premium pb-6 pt-14 md:pb-7 md:pt-16 lg:pb-8 lg:pt-16">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-x-10 lg:gap-y-12">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/img/cropped-MENZIES-LOGO-04-1-240x80.png"
                alt="Menzies College"
                className="h-11 w-auto sm:h-12"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Accredited vocational education with a strong focus on practical training, student
              support and career-ready pathways across health and trades.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              RTO {site.rto} · CRICOS {site.cricos} · ABN {site.abn}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {[
                { href: site.social.facebook, label: 'Facebook' },
                { href: site.social.linkedin, label: 'LinkedIn' },
                { href: site.social.instagram, label: 'Instagram' },
                { href: site.social.youtube, label: 'YouTube' },
              ].map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Explore', links: footerNav.explore },
            { title: 'Courses', links: courseLinks },
            { title: 'Student Resources', links: footerNav.resources },
          ].map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-white/70 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-6">
          <div className="flex items-start gap-3 text-sm text-white/70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
            <span>Level 4, 355 Spencer Street, West Melbourne VIC 3003</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Phone className="h-4 w-4 shrink-0 text-coral" />
            <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Mail className="h-4 w-4 shrink-0 text-coral" />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/students/terms" className="hover:text-white">
              Policies
            </Link>
            <Link to="/students/terms" className="hover:text-white">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
