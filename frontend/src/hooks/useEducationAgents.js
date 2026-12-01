import { useEffect, useState } from 'react'
import { fetchEducationAgents } from '../services/api'
import { site } from '../data/site'
import { resolveAssetFileUrl } from '../utils/resolveAssetFileUrl'

const AGENT_LIST_TITLE = 'Current List of Approved Education Agents'

function mapAgents(rows = []) {
  return rows
    .filter((item) => item?.status !== false)
    .map((item) => ({
      id: item.agent_id,
      title: AGENT_LIST_TITLE,
      url: resolveAssetFileUrl(item.agent_file, site.educationAgentPath),
    }))
    .filter((item) => item.url)
}

export function useEducationAgents() {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    setLoading(true)
    fetchEducationAgents()
      .then((rows) => {
        if (!active) return
        setAgents(mapAgents(rows))
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setAgents([])
        setError(err.message || 'Unable to load education agents list')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { agents, loading, error }
}
