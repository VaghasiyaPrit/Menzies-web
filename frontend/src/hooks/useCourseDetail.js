import { useEffect, useState } from 'react'
import { fetchCourseDetail, fetchCourses } from '../services/api'
import { useProgrammes } from './useProgrammes'

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function useCourseDetail({ categorySlug, slug, courseIdFromQuery }) {
  const { programmes, loading: programmesLoading } = useProgrammes()
  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notFound, setNotFound] = useState(false)

  const programme = programmes.find((item) => item.slug === categorySlug) || null

  useEffect(() => {
    let active = true

    async function load() {
      setError(null)
      setNotFound(false)

      try {
        let courseId = courseIdFromQuery ? Number(courseIdFromQuery) : null

        if (!courseId) {
          if (programmesLoading) {
            setLoading(true)
            return
          }
          if (!programme?.programmeId) {
            if (!programmesLoading) {
              setNotFound(true)
              setDetail(null)
              setLoading(false)
            }
            return
          }

          setLoading(true)
          const rows = await fetchCourses(programme.programmeId)
          if (!active) return
          const match = rows.find((row) => slugify(row.course_name || '') === slug)
          courseId = match?.course_id ? Number(match.course_id) : null
        } else {
          setLoading(true)
        }

        if (!courseId) {
          if (!active) return
          setNotFound(true)
          setDetail(null)
          setLoading(false)
          return
        }

        const data = await fetchCourseDetail(courseId)
        if (!active) return

        if (!data) {
          setNotFound(true)
          setDetail(null)
          setLoading(false)
          return
        }

        setDetail(data)
      } catch (err) {
        if (!active) return
        setError(err.message || 'Unable to load course detail')
        setDetail(null)
      } finally {
        if (active && (!programmesLoading || courseIdFromQuery)) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      active = false
    }
  }, [
    categorySlug,
    slug,
    courseIdFromQuery,
    programmesLoading,
    programme?.programmeId,
  ])

  return {
    detail,
    programme,
    loading: loading || (!courseIdFromQuery && programmesLoading),
    error,
    notFound,
  }
}
