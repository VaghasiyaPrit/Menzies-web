import { site } from '../data/site'

const KNOWN_FOLDERS = new Set(['term_condition', 'student_form', 'fee', 'agent'])

const LEGACY_PATH =
  /(?:^|\/)(?:admin\/)?assets\/files\/(term_condition|student_form|fee|agent)\/([^/?#]+)/i

function getAssetsBaseUrl() {
  return String(import.meta.env.VITE_ASSETS_URL || site.assetsBaseUrl || '')
    .trim()
    .replace(/\/$/, '')
}

function extractFromLegacyPath(input = '') {
  const match = String(input).match(LEGACY_PATH)
  if (!match) return null
  const folder = match[1].toLowerCase()
  const fileName = match[2].split('/').filter(Boolean).pop()
  if (!fileName) return null
  return `files/${folder}/${fileName}`
}

/**
 * DB uploads use admin/assets/files/{folder}/file.pdf but the live site only serves
 * PDF bytes from the Vite copy at public/files/{folder}/ — not under /admin/assets/...
 */
export function normalizePublicFilePath(filePath = '', defaultFolder = '') {
  const raw = String(filePath || '').trim()
  if (!raw) return ''

  const fromLegacy = extractFromLegacyPath(raw)
  if (fromLegacy) return fromLegacy

  if (/^https?:\/\//i.test(raw)) {
    const fromUrl = extractFromLegacyPath(raw)
    return fromUrl || raw
  }

  const cleaned = raw.replace(/\\/g, '/').replace(/^\/+/, '')

  if (/^files\/(term_condition|student_form|fee|agent)\//i.test(cleaned)) {
    return cleaned
  }

  const folderKey = String(defaultFolder || '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/^(?:admin\/)?assets\/files\//i, 'files/')

  let fileName = cleaned
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/').filter(Boolean)
    const maybeFolder = parts.length >= 2 ? parts[parts.length - 2].toLowerCase() : ''
    if (KNOWN_FOLDERS.has(maybeFolder)) {
      return `files/${maybeFolder}/${parts[parts.length - 1]}`
    }
    fileName = parts[parts.length - 1]
  }

  if (!fileName) return ''
  if (!folderKey) return `files/${fileName}`

  return `${folderKey}/${fileName}`
}

export function resolveAssetFileUrl(filePath = '', defaultFolder = '') {
  const normalized = normalizePublicFilePath(filePath, defaultFolder)
  if (!normalized) return ''
  if (/^https?:\/\//i.test(normalized)) return normalized

  const relative = normalized.replace(/^\/+/, '')
  const useRelative =
    site.fileUrlsUseRelative !== false &&
    String(import.meta.env.VITE_FILE_URLS_RELATIVE ?? 'true').toLowerCase() !== 'false'
  if (useRelative) return `/${relative}`

  const base = getAssetsBaseUrl()
  return base ? `${base}/${relative}` : `/${relative}`
}