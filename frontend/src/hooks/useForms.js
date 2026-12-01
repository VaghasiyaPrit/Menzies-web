import { useEffect, useMemo, useState } from 'react'
import { fetchForms } from '../services/api'
import { site } from '../data/site'
import { resolveAssetFileUrl } from '../utils/resolveAssetFileUrl'

function mapForms(rows = []) {
  return rows
    .filter((item) => item?.status !== false)
    .map((item) => ({
      id: item.form_id,
      type: String(item.type || '').trim(),
      title: String(item.title || '').trim(),
      url: resolveAssetFileUrl(item.forms, site.studentFormPath),
    }))
    .filter((item) => item.title && item.url)
}

export function useForms() {
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    setLoading(true)
    fetchForms()
      .then((rows) => {
        if (!active) return
        setForms(mapForms(rows))
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setForms([])
        setError(err.message || 'Unable to load forms')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const types = useMemo(() => {
    return [...new Set(forms.map((item) => item.type).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b),
    )
  }, [forms])

  return { forms, types, loading, error }
}
