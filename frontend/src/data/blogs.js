export const blogCategories = [
  'Nursing',
  'Dental Health',
  'Aged Care',
  'Automotive',
  'International Nursing',
  'Study in Australia',
]

export const blogs = [
  {
    id: 'diploma-of-nursing-career',
    slug: 'unlocking-a-rewarding-career-diploma-of-nursing',
    title: 'Unlocking a Rewarding Career: Why Pursuing a Diploma in Nursing is Your Key to Success',
    category: 'Nursing',
    date: '2024-06-12',
    excerpt:
      'Explore why Diploma of Nursing remains a strong pathway into enrolled nursing practice and Australia’s evolving healthcare workforce.',
    image: '/img/blogs/photo-1576091160399-112ba8d25d1d.jpg',
    content: [
      'In today’s healthcare landscape, nurses remain essential to patient outcomes across hospitals, aged care and community settings. For people seeking a practical and nationally recognised entry into nursing, the Diploma of Nursing is a focused vocational pathway.',
      'At Menzies College of Nursing & Health, HLT54121 Diploma of Nursing is designed around the knowledge and skills required for registration as an Enrolled Nurse in Australia, with units aligned to Nursing and Midwifery Board of Australia expectations.',
      'Students develop clinical foundations through structured learning, simulation and professional experience placement. This combination helps build confidence before entering workplace environments under the supervision of a registered nurse.',
      'If you are considering nursing, review course entry requirements carefully, confirm English language expectations, and speak with admissions about placement and registration pathways relevant to your circumstances.',
    ],
  },
  {
    id: 'dental-technology-pathway',
    slug: 'diploma-of-dental-technology-pathway',
    title: 'Diploma of Dental Technology by Menzies College of Nursing & Health: A Pathway to a Rewarding Career',
    category: 'Dental Health',
    date: '2024-05-20',
    excerpt:
      'Learn how dental technology training can prepare graduates for laboratory and clinic-based technical roles.',
    image: '/img/blogs/photo-1606811841689-23dfddce3e95.jpg',
    content: [
      'Dental technology plays a critical role in supporting dental professionals and improving patient outcomes through custom appliances and restorative work.',
      'The Diploma of Dental Technology at Menzies is delivered as a full-time pathway over 95 weeks, including holiday breaks, with a strong practical laboratory focus and professional placement in dental settings.',
      'Graduates may pursue roles as dental technicians in dental surgeries, laboratories and denture clinics. Some may later explore laboratory ownership, depending on experience and business readiness.',
      'Prospective students should confirm current fees, entry requirements and placement expectations with the college before applying.',
    ],
  },
  {
    id: 'aged-care-future',
    slug: 'future-of-senior-care-aged-care-pathway',
    title: 'The Future of Senior Care: Why Aged Care Training Matters in Australia',
    category: 'Aged Care',
    date: '2024-04-18',
    excerpt:
      'Australia’s ageing population continues to increase demand for skilled, compassionate aged care professionals.',
    image: '/img/blogs/photo-1576765608535-5f04d1e3f289.jpg',
    content: [
      'Demand for trained aged care professionals continues to grow as Australia’s population ages. Person-centred support, communication and safe care practices remain at the heart of quality senior care.',
      'Menzies offers pathways including Certificate III in Individual Support and Certificate IV in Ageing Support, with hands-on teaching and required work placement components.',
      'These qualifications help learners build practical capability for residential, home and community settings while developing professional communication with clients, families and care teams.',
      'Anyone considering aged care should review placement requirements, suitability assessments and current course information before enrolment.',
    ],
  },
  {
    id: 'oba-international-nurses',
    slug: 'oba-preparation-for-international-nurses',
    title: 'Launch Your Australian Nursing Career with an OBA Preparation Course for International Nurses',
    category: 'International Nursing',
    date: '2024-03-28',
    excerpt:
      'Internationally qualified nurses can prepare for OBA Stage 1 MCQ and Stage 2 OSCE through a structured Menzies pathway.',
    image: '/img/blogs/photo-1631217868264-e5b90bb7e133.jpg',
    content: [
      'Australia’s healthcare system offers meaningful opportunities for internationally qualified nurses and midwives, but registration requires meeting NMBA pathways including the Outcome Based Assessment where applicable.',
      'Menzies offers an intensive preparation structure covering online MCQ preparation, face-to-face OSCE preparation in Melbourne, and a post-registration internship arrangement after successful NMBA registration.',
      'Applicants generally need an AHPRA approval letter indicating stream of entry, evidence of NMBA English language standards, and immunisation evidence before internship commencement.',
      'Always confirm current fees, intake timing and admission requirements directly with the college, as published details can change.',
    ],
  },
  {
    id: 'automotive-training',
    slug: 'automotive-training-melbourne-workshop',
    title: 'Automotive Training in Melbourne: Practical Skills for a Technical Career',
    category: 'Automotive',
    date: '2024-02-14',
    excerpt:
      'Discover how workshop-based automotive qualifications can build mechanical and electrical career pathways.',
    image: '/img/blogs/photo-1487754180451-c456f719a1fc.jpg',
    content: [
      'Automotive service and repair remains a skilled trade pathway with clear progression from Certificate III through Certificate IV and Diploma qualifications.',
      'At Menzies, automotive training is delivered in a workshop environment designed to simulate real workplace conditions across mechanical and electrical streams.',
      'Students can explore packaged pathways that progress from foundational certificates into diagnostic and technology diplomas, subject to pre-requisites.',
      'Prospective students should review campus locations, including the Macaulay Road practical workshop, and confirm current course packages with admissions.',
    ],
  },
  {
    id: 'melbourne-dental-assistant',
    slug: 'melbourne-dental-assistant-training',
    title: 'Why Melbourne is a Strong Place to Pursue Dental Assistant Training',
    category: 'Dental Health',
    date: '2024-01-22',
    excerpt:
      'Melbourne’s healthcare and education ecosystem makes it an attractive city for dental assisting students.',
    image: '/img/blogs/photo-1609840114035-3c981b782dfe.jpg',
    content: [
      'Melbourne offers a vibrant mix of education, healthcare employers and student lifestyle amenities that support vocational learners.',
      'Dental assisting pathways can open doors into clinic support roles where communication, infection control and chairside skills are essential.',
      'Menzies delivers dental health training with a practical emphasis and placement connections in dental settings.',
      'If you are exploring Certificate III in Dental Assisting, contact the college for current entry criteria, fees and intake dates.',
    ],
  },
]

export function getBlog(slug) {
  return blogs.find((b) => b.slug === slug)
}

export function searchBlogs(query = '', category = 'all') {
  const q = query.trim().toLowerCase()
  return blogs.filter((blog) => {
    const matchCategory = category === 'all' || blog.category === category
    const matchQuery =
      !q ||
      blog.title.toLowerCase().includes(q) ||
      blog.excerpt.toLowerCase().includes(q) ||
      blog.category.toLowerCase().includes(q)
    return matchCategory && matchQuery
  })
}

export function getAdjacentBlogs(slug) {
  const index = blogs.findIndex((b) => b.slug === slug)
  if (index < 0) return { prev: null, next: null }
  return {
    prev: index > 0 ? blogs[index - 1] : null,
    next: index < blogs.length - 1 ? blogs[index + 1] : null,
  }
}
