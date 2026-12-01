import { useEffect, useMemo, useState } from 'react'
import { fetchFees } from '../services/api'
import { site } from '../data/site'
import { resolveAssetFileUrl } from '../utils/resolveAssetFileUrl'

function cleanFeeTitle(name = '') {
  return String(name || '')
    .trim()
    .replace(/^click\s+here\s+(for|to)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function mapFees(rows = []) {
  return rows
    .filter((item) => item?.status !== false)
    .map((item) => ({
      id: item.fee_id,
      type: String(item.fee_type || '').trim(),
      title: cleanFeeTitle(item.fee_name),
      url: resolveAssetFileUrl(item.forms, site.feePath),
      createdAt: item.create_date || null,
    }))
    .filter((item) => item.title && item.url)
}

export function useFees() {
  const [fees, setFees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    setLoading(true)
    fetchFees()
      .then((rows) => {
        if (!active) return
        setFees(mapFees(rows))
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setFees([])
        setError(err.message || 'Unable to load fees')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const types = useMemo(() => {
    return [...new Set(fees.map((item) => item.type).filter(Boolean))]
  }, [fees])

  return { fees, types, loading, error }
}
