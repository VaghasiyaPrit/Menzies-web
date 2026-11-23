import { categories as staticCategories } from '../data/courses'
import { DEFAULT_PROGRAMME_IMAGE } from './defaultImage'

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function mapProgrammesToCategories(programmes = []) {
  return programmes
    .filter((item) => item?.status !== false)
    .map((item) => {
      const name = item.programme_name || item.Programme_Name || item.name || ''
      const slugCandidate = slugify(name)
      const matched =
        staticCategories.find(
          (cat) =>
            cat.title.toLowerCase() === name.toLowerCase() ||
            cat.slug === slugCandidate ||
            slugify(cat.title) === slugCandidate,
        ) || null

      const apiImage = String(item.programme_img || '').trim()

      return {
        id: String(item.programme_id ?? matched?.id ?? slugCandidate),
        slug: matched?.slug || slugCandidate,
        title: name || matched?.title || 'Programme',
        shortTitle: name || matched?.shortTitle || 'Programme',
        description: matched?.description || 'Explore nationally recognised training pathways.',
        image: apiImage || matched?.image || DEFAULT_PROGRAMME_IMAGE,
        accent: matched?.accent || '#315CE8',
        programmeId: item.programme_id,
      }
    })
}
