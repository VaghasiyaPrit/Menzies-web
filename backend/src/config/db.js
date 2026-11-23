import sql from 'mssql'

let pool = null

export function getPool() {
  if (!pool) {
    throw new Error('MSSQL is not connected yet.')
  }
  return pool
}

export function isDbConnected() {
  return Boolean(pool?.connected)
}

export async function connectDB() {
  const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_NAME || 'menzies',
    port: Number(process.env.DB_PORT || 1433),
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

  pool = await sql.connect(config)

  console.log(
    `MSSQL connected successfully → server: ${config.server}, database: ${config.database}`,
  )

  return pool
}

export { sql }
