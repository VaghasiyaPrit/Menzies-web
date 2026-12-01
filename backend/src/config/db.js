import sql from 'mssql'

let pool = null
let connecting = null

export function getPool() {
  if (!pool) {
    throw new Error('MSSQL is not connected yet.')
  }
  return pool
}

export function isDbConnected() {
  return Boolean(pool?.connected)
}

function buildConfig() {
  return {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_NAME || 'menzies',
    port: Number(process.env.DB_PORT || 1433),
    connectionTimeout: Number(process.env.DB_CONNECTION_TIMEOUT || 15000),
    requestTimeout: Number(process.env.DB_REQUEST_TIMEOUT || 30000),
    options: {
      encrypt: process.env.DB_ENCRYPT === 'true',
      trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE !== 'false',
    },
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },
  }
}

export async function connectDB() {
  if (pool?.connected) return pool
  if (connecting) return connecting

  const config = buildConfig()

  connecting = (async () => {
    try {
      pool = await sql.connect(config)
      console.log(
        `MSSQL connected successfully → server: ${config.server}, database: ${config.database}`,
      )
      return pool
    } finally {
      connecting = null
    }
  })()

  return connecting
}

export async function ensureDB() {
  try {
    return await connectDB()
  } catch (error) {
    console.error('MSSQL connection failed:', error.message)
    pool = null
    return null
  }
}

export { sql }
