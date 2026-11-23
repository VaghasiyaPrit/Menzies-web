export const primaryNav = [
  { label: 'Home', path: '/' },
  {
    label: 'Courses',
    path: '/courses',
    children: [
      { label: 'All Courses', path: '/courses' },
      { label: 'Automotive', path: '/courses/automotive' },
      { label: 'Dental Health', path: '/courses/dental-health' },
      { label: 'Aged Care & Community Services', path: '/courses/aged-care' },
      { label: 'Pathology', path: '/courses/pathology' },
      { label: 'Nursing', path: '/courses/nursing' },
      { label: 'Internationally Qualified Nurses', path: '/courses/internationally-qualified-nurses' },
    ],
  },
  {
    label: 'Students',
    path: '/students/international-students',
    children: [
      { label: 'International Students', path: '/students/international-students' },
      { label: 'Fees', path: '/students/fees' },
      { label: 'Student Support Services', path: '/students/support' },
      { label: 'Forms and Documents', path: '/students/forms' },
      { label: 'Terms and Conditions', path: '/students/terms' },
    ],
  },
  {
    label: 'Current Students',
    path: '/current-students',
    children: [
      { label: 'Student Hub', path: '/current-students' },
      { label: 'Canvas Login', path: 'https://menzies.instructure.com/', external: true },
      { label: 'Placement Booking', path: 'https://placement.menzies.vic.edu.au/', external: true },
    ],
  },
  {
    label: 'About Us',
    path: '/about/welcome',
    children: [
      { label: 'Welcome to Menzies', path: '/about/welcome' },
      { label: 'Why Choose Menzies', path: '/about/why-choose' },
      { label: 'Our Campuses', path: '/about/campuses' },
      { label: 'Education Agents', path: '/about/agents' },
    ],
  },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Contact', path: '/contact' },
]

export const footerNav = {
  explore: [
    { label: 'Courses', path: '/courses' },
    { label: 'Apply Now', path: '/apply' },
    { label: 'International Students', path: '/students/international-students' },
    { label: 'Current Students', path: '/current-students' },
    { label: 'Blogs', path: '/blogs' },
  ],
  courses: [
    { label: 'Nursing', path: '/courses/nursing' },
    { label: 'Dental Health', path: '/courses/dental-health' },
    { label: 'Aged Care', path: '/courses/aged-care' },
    { label: 'Pathology', path: '/courses/pathology' },
    { label: 'Automotive', path: '/courses/automotive' },
    { label: 'OBA Preparation', path: '/courses/internationally-qualified-nurses' },
  ],
  resources: [
    { label: 'Fees', path: '/students/fees' },
    { label: 'Student Support', path: '/students/support' },
    { label: 'Forms & Documents', path: '/students/forms' },
    { label: 'Policies', path: '/students/terms' },
    { label: 'Contact', path: '/contact' },
  ],
}
