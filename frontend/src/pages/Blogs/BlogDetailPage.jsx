import { Link, Navigate, useParams } from 'react-router-dom'
import SEO from '../../components/common/SEO'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { getAdjacentBlogs, getBlog, blogs } from '../../data/blogs'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const blog = getBlog(slug)

  if (!blog) return <Navigate to="/blogs" replace />

  const { prev, next } = getAdjacentBlogs(slug)
  const related = blogs.filter((item) => item.category === blog.category && item.slug !== blog.slug).slice(0, 2)

  return (
    <>
      <SEO title={blog.title} description={blog.excerpt} path={`/blogs/${blog.slug}`} image={blog.image} />
      <article>
        <section className="relative overflow-hidden bg-navy text-white">
          <img src={blog.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/50" />
          <div className="container-premium relative pb-16 pt-32 md:pb-24 md:pt-40">
            <p className="eyebrow text-gold">
              {blog.category} · {blog.date}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
              {blog.title}
            </h1>
            <p className="mt-6 max-w-2xl text-white/75">{blog.excerpt}</p>
          </div>
        </section>

        <section className="section-pad bg-ivory">
          <div className="container-premium grid gap-12 lg:grid-cols-[1fr_0.4fr]">
            <Reveal>
              <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-slate md:text-lg">
                {blog.content.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <div className="mx-auto mt-10 flex max-w-3xl flex-wrap gap-3">
                <Button to="/courses" variant="dark">
                  Explore Courses
                </Button>
                <Button to="/apply" variant="secondary">
                  Apply Now
                </Button>
              </div>
            </Reveal>

            <aside className="space-y-8">
              {related.length > 0 && (
                <div className="rounded-[1.5rem] border border-mist bg-white p-6">
                  <h2 className="font-display text-2xl text-navy">Related articles</h2>
                  <ul className="mt-4 space-y-4">
                    {related.map((item) => (
                      <li key={item.id}>
                        <Link to={`/blogs/${item.slug}`} className="text-sm font-semibold text-navy hover:text-royal">
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="rounded-[1.5rem] bg-navy p-6 text-white">
                <h2 className="font-display text-2xl">Ready to take the next step?</h2>
                <p className="mt-3 text-sm text-white/70">Speak with our team about course options and applications.</p>
                <Button to="/contact" variant="coral" className="mt-5">
                  Contact Us
                </Button>
              </div>
            </aside>
          </div>

          <div className="container-premium mt-16 flex flex-col gap-4 border-t border-mist pt-8 md:flex-row md:justify-between">
            {prev ? (
              <Link to={`/blogs/${prev.slug}`} className="text-sm font-semibold text-navy">
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/blogs/${next.slug}`} className="text-sm font-semibold text-navy md:text-right">
                {next.title} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </section>
      </article>
    </>
  )
}
