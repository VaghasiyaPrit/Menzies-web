import { Helmet } from 'react-helmet-async'
import { site } from '../../data/site'

const SHARE_THUMBNAIL = 'https://menzies.vic.edu.au/img/thumnail.jpg'

const DEFAULT_DESCRIPTION =
  'Industry-focused vocational education in nursing, dental health, aged care, pathology and automotive. RTO 21834 | CRICOS 02815M.'

function resolveShareImage(image) {
  if (!image) return SHARE_THUMBNAIL
  if (/^https?:\/\//i.test(image)) return image
  const base = site.website.replace(/\/$/, '')
  return image.startsWith('/') ? `${base}${image}` : `${base}/${image}`
}

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = SHARE_THUMBNAIL,
}) {
  const fullTitle = title ? `${title} | ${site.shortName}` : site.name
  const url = `${site.website.replace(/\/$/, '')}${path}`
  const shareImage = resolveShareImage(image)

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:image" content={shareImage} />
      <meta property="og:image:secure_url" content={shareImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={shareImage} />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}
