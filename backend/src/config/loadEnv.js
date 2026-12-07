import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

const NON_SECRET_FILE = 'env'
// `.env` loads last so local Menzies mail settings win over legacy `secrets.env`.
const SECRET_FILES = ['secrets.env', '.env']

function loadFile(filePath, override) {
  if (!fs.existsSync(filePath)) return false
  dotenv.config({ path: filePath, override })
  return true
}

export function loadBackendEnv({ force = false } = {}) {
  void force

  const roots = [__backendDir, process.cwd()].filter(
    (dir, i, arr) => dir && arr.indexOf(dir) === i,
  )

  for (const root of roots) {
    loadFile(path.join(root, NON_SECRET_FILE), false)
  }

  for (const root of roots) {
    for (const name of SECRET_FILES) {
      loadFile(path.join(root, name), true)
    }
  }
}

loadBackendEnv()