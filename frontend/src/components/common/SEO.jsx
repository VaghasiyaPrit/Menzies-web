import { Helmet } from 'react-helmet-async'
import { site } from '../../data/site'

export default function SEO({
  title,
  description = 'Industry-focused vocational education in nursing, dental health, aged care, pathology and automotive at Menzies College of Nursing & Health.',
  path = '/',
  image = '/img/site/photo-1576091160399-112ba8d25d1d.jpg',
}) {
  const fullTitle = title ? `${title} | ${site.shortName}` : site.name
  const url = `${site.website.replace(/\/$/, '')}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}
