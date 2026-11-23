import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { connectDB } from './src/config/db.js'
import healthRoutes from './src/routes/health.js'
import enquiryRoutes, { createAgentEnquiry } from './src/routes/enquiry.js'
import programmesRoutes from './src/routes/programmes.js'
import coursesRoutes from './src/routes/courses.js'
import allCoursesRoutes from './src/routes/allCourses.js'
import courseDetailRoutes from './src/routes/courseDetail.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// No manual copy needed: upload frontend/dist next to backend/
// Optional: backend/public if you use prepare:upload
const candidateDirs = [
  path.resolve(__dirname, '../frontend/dist'),
  path.resolve(__dirname, './public'),
]

const frontendDist =
  candidateDirs.find((dir) => fs.existsSync(path.join(dir, 'index.html'))) || null
const hasFrontendBuild = Boolean(frontendDist)

const app = express()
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
      enquiry: 'POST /api/enquiry',
      agentEnquiry: 'POST /api/agent-enquiry',
    },
  })
})

app.use('/api/health', healthRoutes)
app.use('/api/programmes', programmesRoutes)
app.use('/api/courses', coursesRoutes)
app.use('/api/all-courses', allCoursesRoutes)
app.use('/api/course-detail', courseDetailRoutes)
app.use('/api/enquiry', enquiryRoutes)
app.post('/api/agent-enquiry', createAgentEnquiry)

if (hasFrontendBuild) {
  app.use(express.static(frontendDist))

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.sendFile(path.join(frontendDist, 'index.html'))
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
  try {
    await connectDB()
    console.log('Database connection ready.')
    app.listen(PORT, () => {
      console.log(`Menzies backend listening on http://localhost:${PORT}`)
      if (hasFrontendBuild) {
        console.log(`Frontend served from ${frontendDist}`)
      } else {
        console.log('Frontend public missing — API only mode')
      }
    })
  } catch (error) {
    console.error('Failed to start backend:', error.message)
    process.exit(1)
  }
}

start()
