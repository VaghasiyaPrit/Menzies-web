/** Open Graph defaults — keep in sync with frontend/index.html */
export const SHARE_SITE_ORIGIN =
  (process.env.PUBLIC_SITE_URL || 'https://menzies.vic.edu.au').replace(/\/$/, '')

export const SHARE_TITLE = 'Menzies College of Nursing & Health'

export const SHARE_DESCRIPTION =
  'Industry-focused vocational education in nursing, dental health, aged care, pathology and automotive. RTO 21834 | CRICOS 02815M.'

export const SHARE_IMAGE = `${SHARE_SITE_ORIGIN}/img/thumnail.jpg`
export const SHARE_IMAGE_WIDTH = '526'
export const SHARE_IMAGE_HEIGHT = '526'

const SOCIAL_BOT_UA =
  /facebookexternalhit|Facebot|Twitterbot|WhatsApp|LinkedInBot|Slackbot|TelegramBot|Discordbot|Pinterest|Googlebot|bingbot/i

export function isSocialCrawler(userAgent) {
  return SOCIAL_BOT_UA.test(String(userAgent || ''))
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
}

export function buildShareHead(pageUrl) {
  const url = escapeHtml(pageUrl)
  const title = escapeHtml(SHARE_TITLE)
  const description = escapeHtml(SHARE_DESCRIPTION)
  const image = escapeHtml(SHARE_IMAGE)

  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <link rel="image_src" href="${image}" />
    <meta property="og:locale" content="en_AU" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="${title}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:url" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="${SHARE_IMAGE_WIDTH}" />
    <meta property="og:image:height" content="${SHARE_IMAGE_HEIGHT}" />
    <meta property="og:image:alt" content="${title}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${title}" />`
}

/**
 * Replace default head meta so Facebook/WhatsApp always get absolute OG tags (no JS).
 */
export function injectShareMeta(html, pageUrl) {
  const shareBlock = buildShareHead(pageUrl)
  const titleThroughTwitter =
    /<title>[\s\S]*?<meta name="twitter:image:alt"[^>]*>\s*\r?\n/

  if (titleThroughTwitter.test(html)) {
    return html.replace(titleThroughTwitter, `${shareBlock}\n`)
  }

  return html.replace('</head>', `${shareBlock}\n  </head>`)
}

export function pageUrlFromRequest(req) {
  const path = req.path && req.path !== '/' ? req.path : '/'
  return `${SHARE_SITE_ORIGIN}${path}`
}