const WINDOW_MS = 15 * 60 * 1000
const MAX_REQUESTS = 8

const buckets = new Map()

function clientKey(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

export function contactEnquiryRateLimit(req, res, next) {
  const key = clientKey(req)
  const now = Date.now()

  let bucket = buckets.get(key)
  if (!bucket || now - bucket.start > WINDOW_MS) {
    bucket = { start: now, count: 0 }
    buckets.set(key, bucket)
  }

  bucket.count += 1
  if (bucket.count > MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: 'Too many enquiries from your connection. Please try again later.',
    })
  }

  return next()
}