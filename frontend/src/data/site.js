export const site = {
  name: 'Menzies College of Nursing & Health',
  shortName: 'Menzies',
  legalName: 'Menzies Institute of Technology Pty Ltd',
  tradingName: 'Menzies College of Nursing & Health',
  rto: '21834',
  cricos: '02815M',
  abn: '53 120 653 910',
  email: 'info@menzies.vic.edu.au',
  phone: '1300 244 002',
  phoneIntl: '+61 1300 244 002',
  fax: '+61 3 9328 5879',
  website: 'https://www.menzies.vic.edu.au',
  assetsBaseUrl: 'https://website.menzies.vic.edu.au',
  /** Relative /files/... links so IIS serves PDFs without Node (avoids 500 when API is down). */
  fileUrlsUseRelative: true,
  /**
   * Public PDF URLs (Express/IIS serve `public/files/...`).
   * Admin DB paths like admin/assets/files/term_condition/… are rewritten in resolveAssetFileUrl.
   */
  termConditionPath: 'files/term_condition',
  studentFormPath: 'files/student_form',
  educationAgentPath: 'files/agent',
  feePath: 'files/fee',
  hours: '8.30AM – 4.30PM AEST',
  canvas: 'https://menzies.instructure.com/',
  studyMelbourne: 'https://studymelbourne.vic.gov.au/',
  livingCosts: 'https://www.studyaustralia.gov.au/english/live/living-and-education-costs/living-costs-in-australia',
  social: {
    facebook: 'https://www.facebook.com/MenziesCollege',
    linkedin: 'https://au.linkedin.com/company/menzies-institute-of-technology',
    instagram: 'https://www.instagram.com/menzies.college',
  },
}

export const campuses = [
  {
    id: 'spencer',
    name: 'Spencer Street Campus (Main Office)',
    city: 'West Melbourne',
    state: 'VIC',
    address: 'Level 4, 355 Spencer Street, West Melbourne, VIC 3003, Australia',
    mapEmbed:
      'https://www.google.com/maps?q=Level+4,+355+Spencer+Street,+West+Melbourne+VIC+3003&output=embed',
    facilities: [
      'Training sessions',
      'Practical demonstration / Simulation practical sessions',
    ],
    image:
      '/img/site/photo-1497366216548-37526070297c.jpg',
  },
  {
    id: 'perth',
    name: 'Perth Campus',
    city: 'Perth',
    state: 'WA',
    address: 'Level 7, 251 Adelaide Terrace, Perth, WA 6000, Australia',
    phone: '0415 872 050',
    mapEmbed:
      'https://www.google.com/maps?q=Level+7,+251+Adelaide+Terrace,+Perth+WA+6000&output=embed',
    note: 'International students only',
    facilities: [
      'Training sessions',
      'Practical demonstration / Simulation practical sessions',
      'International students only',
    ],
    image:
      '/img/site/photo-1521737711867-e3b97375f902.jpg',
  },
]
