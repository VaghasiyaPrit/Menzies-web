import { courses as staticCourses, categories as staticCategories } from '../data/courses'
import { DEFAULT_PROGRAMME_IMAGE } from './defaultImage'

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function stripHtml(value = '') {
  return String(value)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function mapApiCourse(item, programme = null) {
  if (!item || item.status === false) return null

  const code = String(item.course_code || item.Course_Code || '').trim()
  const cricos = String(item.cricos_code || item.Cricos_Code || '').trim()
  const programmeId = item.programme_id ?? programme?.programmeId ?? programme?.id

  const detailBlob = `${item.course_detail || ''} ${item.other_details || ''}`.toLowerCase()

  let matched =
    staticCourses.find(
      (course) =>
        (code && course.vetCode?.toLowerCase() === code.toLowerCase()) ||
        (item.course_name &&
          course.title.toLowerCase() === String(item.course_name).toLowerCase()) ||
        (item.course_name && course.slug === slugify(item.course_name)),
    ) || null

  if (!matched) {
    if (detailBlob.includes('oba') || detailBlob.includes('outcome based assessment')) {
      matched = staticCourses.find((course) => course.id === 'oba-preparation') || null
    } else if (
      detailBlob.includes('dual qualification') ||
      detailBlob.includes('electrical and automotive mechanical dual')
    ) {
      matched = staticCourses.find((course) => course.id === 'dual-automotive') || null
    }
  }

  const name =
    item.course_name ||
    item.Course_Name ||
    matched?.title ||
    (code ? `${code}` : '') ||
    ''

  const matchedCategory =
    programme ||
    staticCategories.find((cat) => cat.id === matched?.category || cat.slug === matched?.category) ||
    null

  const categorySlug =
    programme?.slug ||
    matched?.category ||
    matchedCategory?.slug ||
    'courses'

  const detailText = stripHtml(item.course_detail || '')

  return {
    id: String(item.course_id ?? matched?.id ?? slugify(name || code)),
    courseId: item.course_id,
    programmeId,
    slug: matched?.slug || slugify(name || code),
    title: name || matched?.title || 'Course',
    vetCode: code || matched?.vetCode || '',
    cricos: cricos || matched?.cricos || '',
    category: categorySlug,
    level: matched?.level || 'Course',
    duration: matched?.duration || '',
    overview:
      matched?.overview ||
      (detailText ? detailText.slice(0, 220) : '') ||
      (name ? `${name} is offered through Menzies College of Nursing & Health.` : ''),
    description: matched?.description || '',
    image: matched?.image || programme?.image || DEFAULT_PROGRAMME_IMAGE,
    campuses: matched?.campuses || [],
    status: item.status !== false,
  }
}

export function mapApiCourses(rows = [], programme = null) {
  return rows.map((row) => mapApiCourse(row, programme)).filter(Boolean)
}

export function mapAllApiCourses(rows = [], programmes = []) {
  const byProgrammeId = new Map(
    programmes.map((programme) => [Number(programme.programmeId || programme.id), programme]),
  )

  return rows
    .map((row) => {
      const programme = byProgrammeId.get(Number(row.programme_id)) || null
      return mapApiCourse(row, programme)
    })
    .filter(Boolean)
}
