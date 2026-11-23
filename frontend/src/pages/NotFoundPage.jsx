import SEO from '../components/common/SEO'
import Button from '../components/common/Button'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you requested could not be found." path="/404" />
      <section className="flex min-h-[80vh] items-center bg-navy text-white">
        <div className="container-premium py-32 text-center">
          <p className="eyebrow text-gold">404</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">This page has moved on.</h1>
          <p className="mx-auto mt-5 max-w-lg text-white/70">
            The link may be outdated or the page may no longer exist. Let’s get you back to a useful
            destination.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="coral">
              Back to Home
            </Button>
            <Button to="/courses" variant="ghost">
              Browse Courses
            </Button>
            <Button to="/contact" variant="ghost">
              Contact
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
