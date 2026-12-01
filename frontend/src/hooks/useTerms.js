import { useEffect, useState } from 'react'
import { fetchTerms } from '../services/api'
import { site } from '../data/site'
import { resolveAssetFileUrl } from '../utils/resolveAssetFileUrl'

function mapTerms(rows = []) {
  return rows
    .filter((item) => item?.status !== false)
    .map((item) => ({
      id: item.term_id,
      title: String(item.title || '').trim(),
      url: resolveAssetFileUrl(item.term_file, site.termConditionPath),
    }))
    .filter((item) => item.title && item.url)
}

export function useTerms() {
  const [terms, setTerms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    setLoading(true)
    fetchTerms()
      .then((rows) => {
        if (!active) return
        setTerms(mapTerms(rows))
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setTerms([])
        setError(err.message || 'Unable to load terms and conditions')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { terms, loading, error }
}