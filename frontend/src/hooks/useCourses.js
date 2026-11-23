import { useEffect, useMemo, useState } from 'react'
import { fetchAllCourses, fetchCourses, fetchProgrammes } from '../services/api'
import { mapAllApiCourses, mapApiCourses } from '../utils/mapCourses'
import { mapProgrammesToCategories } from '../utils/mapProgrammes'
import { useProgrammes } from './useProgrammes'

const coursesCache = new Map()

function cacheKey(programmeId) {
  return programmeId == null ? 'all' : String(programmeId)
}

export function useCourses(programmeId = null, { enabled = true } = {}) {
  const key = cacheKey(programmeId)
  const [courses, setCourses] = useState(() => coursesCache.get(key) || [])
  const [loading, setLoading] = useState(() => !(enabled && coursesCache.has(key)))
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function load() {
      if (!enabled) {
        setCourses([])
        setLoading(true)
        return
      }

      if (coursesCache.has(key)) {
        setCourses(coursesCache.get(key))
        setError(null)
        setLoading(false)
        return
      }

      try {
        setLoading(true)

        if (programmeId != null) {
          const rows = await fetchCourses(programmeId)
          if (!active) return
          const mapped = mapApiCourses(rows)
          coursesCache.set(key, mapped)
          setCourses(mapped)
          setError(null)
          return
        }

        const [courseRows, programmeRows] = await Promise.all([
          fetchAllCourses(),
          fetchProgrammes(),
        ])
        if (!active) return

        const programmes = mapProgrammesToCategories(programmeRows)
        const mapped = mapAllApiCourses(courseRows, programmes)

        coursesCache.set(key, mapped)
        setCourses(mapped)
        setError(null)
      } catch (err) {
        if (!active) return
        setError(err.message || 'Unable to load courses')
        setCourses([])
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [programmeId, enabled, key])

  return { courses, loading, error }
}

export function useCoursesByCategorySlug(slug) {
  const { programmes, loading: programmesLoading } = useProgrammes()
  const programme = useMemo(
    () => programmes.find((item) => item.slug === slug) || null,
    [programmes, slug],
  )
  const programmeId = programme?.programmeId ? Number(programme.programmeId) : null
  const ready = !programmesLoading && programmeId != null
  const { courses, loading: coursesLoading, error } = useCourses(programmeId, {
    enabled: ready,
  })

  return {
    programme,
    courses: ready ? courses : [],
    loading: programmesLoading || !ready || coursesLoading,
    error,
  }
}
