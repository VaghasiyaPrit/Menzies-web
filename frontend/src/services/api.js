const API_BASE = import.meta.env.VITE_API_URL || ''
const CACHE_TTL_MS = 5 * 60 * 1000

const memoryCache = new Map()
const inflight = new Map()

function getCached(key) {
  const entry = memoryCache.get(key)
  if (!entry) return undefined
  if (Date.now() - entry.at > CACHE_TTL_MS) {
    memoryCache.delete(key)
    return undefined
  }
  return entry.value
}

function setCached(key, value) {
  memoryCache.set(key, { value, at: Date.now() })
  return value
}

async function cachedRequest(key, requestFn) {
  const cached = getCached(key)
  if (cached !== undefined) return cached

  if (inflight.has(key)) return inflight.get(key)

  const promise = requestFn()
    .then((value) => setCached(key, value))
    .finally(() => {
      inflight.delete(key)
    })

  inflight.set(key, promise)
  return promise
}

async function parseJsonResponse(response, fallbackMessage) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || fallbackMessage)
  }
  return response.json()
}

export async function fetchProgrammes() {
  return cachedRequest('programmes', async () => {
    const response = await fetch(`${API_BASE}/api/programmes`)
    const payload = await parseJsonResponse(response, 'Unable to load programmes right now.')
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function fetchAllCourses() {
  return cachedRequest('all-courses', async () => {
    const response = await fetch(`${API_BASE}/api/all-courses`)
    const payload = await parseJsonResponse(response, 'Unable to load courses right now.')
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function fetchCourses(programmeId) {
  if (!programmeId) {
    throw new Error('programme_id is required to load courses.')
  }

  const key = `courses:${programmeId}`
  return cachedRequest(key, async () => {
    const response = await fetch(
      `${API_BASE}/api/courses?programme_id=${encodeURIComponent(programmeId)}`,
    )
    const payload = await parseJsonResponse(response, 'Unable to load courses right now.')
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function fetchCourseDetail(courseId) {
  if (!courseId) {
    throw new Error('course_id is required to load course detail.')
  }

  const key = `course-detail:${courseId}`
  return cachedRequest(key, async () => {
    const response = await fetch(
      `${API_BASE}/api/course-detail?course_id=${encodeURIComponent(courseId)}`,
    )
    const payload = await parseJsonResponse(response, 'Unable to load course detail right now.')
    return payload?.data || null
  })
}

export async function fetchTerms() {
  return cachedRequest('terms', async () => {
    const response = await fetch(`${API_BASE}/api/terms`)
    const payload = await parseJsonResponse(
      response,
      'Unable to load terms and conditions right now.',
    )
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function fetchForms() {
  return cachedRequest('forms', async () => {
    const response = await fetch(`${API_BASE}/api/forms`)
    const payload = await parseJsonResponse(response, 'Unable to load forms right now.')
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function fetchEducationAgents() {
  return cachedRequest('education-agents', async () => {
    const response = await fetch(`${API_BASE}/api/education-agents`)
    const payload = await parseJsonResponse(
      response,
      'Unable to load education agents list right now.',
    )
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function fetchFees() {
  return cachedRequest('fees', async () => {
    const response = await fetch(`${API_BASE}/api/fees`)
    const payload = await parseJsonResponse(response, 'Unable to load fees right now.')
    return Array.isArray(payload?.data) ? payload.data : []
  })
}

export async function submitEnquiry(form) {
  const response = await fetch(`${API_BASE}/api/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      courseInterest: form.courseInterest,
      citizenship: form.citizenship,
      message: form.message,
      privacyConsent: form.privacyConsent === true,
    }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const detail = data.emailError ? ` ${data.emailError}` : ''
    throw new Error((data.message || 'Unable to submit enquiry right now.') + detail)
  }

  return data
}

export async function submitAgentEnquiry(payload) {
  const response = await fetch(`${API_BASE}/api/agent-enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || 'Unable to submit agent enquiry right now.')
  }

  return response.json()
}
