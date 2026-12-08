import './src/config/loadEnv.js'
import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { ensureDB } from './src/config/db.js'
import healthRoutes from './src/routes/health.js'
import contactMailDebugRoutes from './src/routes/contactMailDebug.js'
import enquiryRoutes, { createAgentEnquiry } from './src/routes/enquiry.js'
import programmesRoutes from './src/routes/programmes.js'
import coursesRoutes from './src/routes/courses.js'
import allCoursesRoutes from './src/routes/allCourses.js'
import courseDetailRoutes from './src/routes/courseDetail.js'
import termsRoutes from './src/routes/terms.js'
import formsRoutes from './src/routes/forms.js'
import educationAgentsRoutes from './src/routes/educationAgents.js'
import feesRoutes from './src/routes/fees.js'
import { injectShareMeta, isSocialCrawler, pageUrlFromRequest } from './src/shareMeta.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// No manual copy needed: upload frontend/dist next to backend/
// Optional: backend/public if you use prepare:upload
const candidateDirs = [
  path.resolve(__dirname, './public'),
  path.resolve(__dirname, '../frontend/dist'),
]

function isFrontendDistDir(dir) {
  if (!fs.existsSync(path.join(dir, 'index.html'))) return false
  return fs.existsSync(path.join(dir, 'img', 'thumnail.jpg'))
}

const frontendDist =
  candidateDirs.find(isFrontendDistDir) ||
  candidateDirs.find((dir) => fs.existsSync(path.join(dir, 'index.html'))) ||
  null
const hasFrontendBuild = Boolean(frontendDist)

const app = express()
app.set('trust proxy', 1)
const PORT = process.env.PORT || 5000
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*'

app.use(
  cors({
    origin: CORS_ORIGIN === '*' ? true : CORS_ORIGIN,
  }),
)
app.use(express.json())

app.get('/api', (_req, res) => {
  res.json({
    message: 'Menzies College API',
    docs: {
      health: 'GET /api/health',
      programmes: 'GET /api/programmes',
      courses: 'GET /api/courses?programme_id=1',
      allCourses: 'GET /api/all-courses',
      courseDetail: 'GET /api/course-detail?course_id=1',
      terms: 'GET /api/terms',
      forms: 'GET /api/forms',
      educationAgents: 'GET /api/education-agents',
      fees: 'GET /api/fees',
      enquiry: 'POST /api/enquiry',
      agentEnquiry: 'POST /api/agent-enquiry',
    },
  })
})

app.use('/api/health', healthRoutes)
app.use('/api/debug/contact-mail', contactMailDebugRoutes)
app.use('/api/programmes', programmesRoutes)
app.use('/api/courses', coursesRoutes)
app.use('/api/all-courses', allCoursesRoutes)
app.use('/api/course-detail', courseDetailRoutes)
app.use('/api/terms', termsRoutes)
app.use('/api/forms', formsRoutes)
app.use('/api/education-agents', educationAgentsRoutes)
app.use('/api/fees', feesRoutes)
app.use('/api/enquiry', enquiryRoutes)
app.post('/api/agent-enquiry', createAgentEnquiry)

if (hasFrontendBuild) {
  const spaIndexPath = path.join(frontendDist, 'index.html')
  let spaIndexTemplate = fs.readFileSync(spaIndexPath, 'utf8')

  try {
    fs.watch(spaIndexPath, () => {
      spaIndexTemplate = fs.readFileSync(spaIndexPath, 'utf8')
    })
  } catch {
    // watch optional (some hosts restrict fs.watch)
  }

  app.use(
    express.static(frontendDist, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.endsWith('thumnail.jpg')) {
          res.setHeader('Cache-Control', 'public, max-age=86400')
          res.setHeader('Content-Type', 'image/jpeg')
        }
      },
    }),
  )

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next()

    const ua = req.headers['user-agent']
    if (isSocialCrawler(ua)) {
      const pageUrl = pageUrlFromRequest(req)
      res
        .status(200)
        .type('html')
        .send(injectShareMeta(spaIndexTemplate, pageUrl))
      return
    }

    res.sendFile(spaIndexPath)
  })
} else {
  app.get('/', (_req, res) => {
    res.json({
      message: 'Menzies College API',
      note: 'Frontend build missing. Put build files in backend/public',
      docs: '/api',
    })
  })
}

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ success: false, message: 'Server error' })
})

async function start() {
  const server = app.listen(PORT, () => {
    console.log(`Menzies backend listening on http://localhost:${PORT}`)
    if (hasFrontendBuild) {
      console.log(`Frontend served from ${frontendDist}`)
    } else {
      console.log('Frontend public missing — API only mode')
    }
  })

  server.on('error', (error) => {
    console.error('HTTP server error:', error.message)
  })

  const db = await ensureDB()
  if (db) {
    console.log('Database connection ready.')
  } else {
    console.warn('Starting without database. API data routes will fail until DB is reachable.')
  }

  const smtpUser = process.env.SMTP_USER?.trim()
  const graphReady =
    smtpUser &&
    process.env.AZURE_TENANT_ID?.trim() &&
    (process.env.MAIL_GRAPH_REFRESH_TOKEN?.trim() ||
      (process.env.AZURE_CLIENT_ID?.trim() && process.env.SMTP_PASS?.trim()))
  if (graphReady && process.env.CONTACT_MAIL_VIA_GRAPH_ROPC !== 'false') {
    console.log(`Contact notification mail configured (Microsoft Graph / Outlook, from: ${smtpUser}).`)
  } else if (smtpUser && process.env.SMTP_PASS?.trim()) {
    console.log(`Contact notification mail configured (Outlook SMTP: ${smtpUser}).`)
  } else {
    console.warn(
      'Mail not configured — set SMTP_USER, SMTP_PASS, and AZURE_CLIENT_ID (Graph) or enable SMTP on mailbox.',
    )
  }
}

start().catch((error) => {
  console.error('Failed to start backend:', error.message)
  app.listen(PORT, () => {
    console.log(`Menzies backend listening in degraded mode on port ${PORT}`)
  })
})
