export const categories = [
  {
    id: 'automotive',
    slug: 'automotive',
    title: 'Automotive',
    shortTitle: 'Automotive',
    description:
      'Hands-on automotive training in a workshop that simulates real workplace conditions across mechanical and electrical streams.',
    image: '/img/programmes/automotive.jpg',
    accent: '#315CE8',
  },
  {
    id: 'dental-health',
    slug: 'dental-health',
    title: 'Dental Health',
    shortTitle: 'Dental Health',
    description:
      'Practical dental assisting and dental technology pathways supported by campus laboratories and clinical placement.',
    image: '/img/programmes/dental-health.jpg',
    accent: '#5146C8',
  },
  {
    id: 'aged-care',
    slug: 'aged-care',
    title: 'Aged Care & Community Services',
    shortTitle: 'Aged Care',
    description:
      'Person-centred training for aged care and community services roles with required work placement components.',
    image: '/img/programmes/aged-care.jpg',
    accent: '#FF806B',
  },
  {
    id: 'pathology',
    slug: 'pathology',
    title: 'Pathology',
    shortTitle: 'Pathology',
    description:
      'Laboratory-focused pathology assistance training covering specimen collection, dispatch and routine procedures.',
    image: '/img/programmes/pathology.jpg',
    accent: '#E8BE77',
  },
  {
    id: 'nursing',
    slug: 'nursing',
    title: 'Nursing',
    shortTitle: 'Nursing',
    description:
      'Diploma of Nursing pathway preparing graduates for enrolment nurse registration requirements in Australia.',
    image: '/img/programmes/nursing.jpg',
    accent: '#315CE8',
  },
  {
    id: 'internationally-qualified-nurses',
    slug: 'internationally-qualified-nurses',
    title: 'Internationally Qualified Nurses',
    shortTitle: 'IQNM / OBA',
    description:
      'Intensive OBA preparation supporting internationally qualified nurses and midwives through MCQ, OSCE and internship stages.',
    image: '/img/programmes/iqnm-oba.jpg',
    accent: '#5146C8',
  },
]

export const courses = [
  {
    id: 'hlt54121',
    slug: 'diploma-of-nursing',
    title: 'Diploma of Nursing',
    vetCode: 'HLT54121',
    cricos: '112337K',
    category: 'nursing',
    level: 'Diploma',
    duration: '78 weeks (64 tuition + 14 holiday)',
    campuses: ['spencer'],
    overview:
      'HLT54121 Diploma of Nursing encompasses the knowledge and skills required for registration as an Enrolled Nurse in Australia. The combination of core and elective units meets the Nursing and Midwifery Board of Australia’s requirements for registration.',
    description:
      'This qualification prepares students for enrolled nursing practice under the supervision of a registered nurse. Learning blends classroom study, simulation and professional experience placement to develop clinical capability, communication and professional practice.',
    learn: [
      'Foundations of nursing practice and professional standards',
      'Acute and community care contexts',
      'Medication administration and clinical decision support',
      'Mental health and person-centred care',
      'Infection control and workplace safety',
      'Communication with patients, families and healthcare teams',
    ],
    career: [
      'Enrolled Nurse (subject to NMBA registration)',
      'Aged care and acute care support roles',
      'Community health settings',
      'Further nursing study pathways',
    ],
    entryDomestic:
      'Applicants complete a Pre-Training Review and LLND assessment. Academic suitability and English language requirements apply as published for this qualification. Contact admissions for current domestic entry criteria.',
    entryInternational:
      'International applicants must meet academic and English language requirements for the Diploma of Nursing, complete Pre-Training Review processes, and satisfy student visa requirements. Verified current requirements are confirmed during application.',
    english:
      'English language proficiency must meet Nursing and Midwifery Board of Australia registration standards and course entry requirements. Confirm current accepted evidence with admissions.',
    placement:
      'Professional experience placement is a required component of the Diploma of Nursing. Placement arrangements and compliance checks apply.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $26,500 (2026 price list), plus enrolment and material fees as published. Fees are subject to change. Request a current fee schedule for your intake.',
    image: '/img/courses/diploma-of-nursing.jpg',
    faqs: [
      {
        q: 'Does this course support Enrolled Nurse registration?',
        a: 'The qualification is designed to meet NMBA requirements for registration as an Enrolled Nurse. Registration outcomes depend on successful completion and meeting NMBA registration standards.',
      },
      {
        q: 'Where is the course delivered?',
        a: 'Delivery is associated with the West Melbourne campus. Placement occurs in approved healthcare facilities.',
      },
    ],
    related: ['chc33021', 'chc43015', 'oba-preparation'],
  },
  {
    id: 'hlt55118',
    slug: 'diploma-of-dental-technology',
    title: 'Diploma of Dental Technology',
    vetCode: 'HLT55118',
    cricos: '0100881',
    category: 'dental-health',
    level: 'Diploma',
    duration: '95 weeks (73 tuition + 22 holiday)',
    campuses: ['spencer'],
    overview:
      'A hands-on dental technology pathway featuring campus-based practical demonstrations and professional work placement in dental settings.',
    description:
      'Students develop skills to design, construct, repair and maintain dental appliances while applying infection control and laboratory safety practices. The program balances theory with practical laboratory training.',
    learn: [
      'Dental anatomy, materials and laboratory techniques',
      'Complete and partial denture construction',
      'Crowns, bridges and orthodontic devices',
      'Repair and maintenance of dental appliances',
      'Infection control and workplace safety',
      'Use of dental technology equipment and digital tools',
    ],
    career: [
      'Dental Technician',
      'Dental laboratory roles',
      'Denture clinic technical roles',
      'Pathway to laboratory ownership (subject to business capability)',
    ],
    entryDomestic:
      'Pre-Training Review and LLND assessment apply. Confirm academic prerequisites with admissions for your intake.',
    entryInternational:
      'International students must meet academic, English and visa requirements. Contact admissions for verified current criteria.',
    english: 'English language requirements apply for CRICOS enrolment. Confirm accepted evidence with admissions.',
    placement: 'Professional work placement is held at dental clinics as part of course delivery.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $21,000 (2026 price list), plus enrolment and material fees. Fees are subject to change.',
    image: '/img/courses/diploma-of-dental-technology.jpg',
    faqs: [
      {
        q: 'Is training mostly practical?',
        a: 'Yes. Training and practical demonstrations are held on campus, with professional work placement in dental clinics.',
      },
    ],
    related: ['hlt35021', 'hlt54121'],
  },
  {
    id: 'hlt35021',
    slug: 'certificate-iii-in-dental-assisting',
    title: 'Certificate III in Dental Assisting',
    vetCode: 'HLT35021',
    cricos: '106096F',
    category: 'dental-health',
    level: 'Certificate III',
    duration: '36 weeks',
    campuses: ['spencer'],
    overview:
      'Entry pathway into dental assisting with practical skills for chairside support and clinic operations.',
    description:
      'This qualification develops communication, infection control and assisting skills used in dental practices. Enquire for current unit clustering and placement arrangements.',
    learn: [
      'Chairside assisting fundamentals',
      'Infection prevention and control',
      'Patient communication and care',
      'Dental practice procedures',
    ],
    career: ['Dental Assistant', 'Dental clinic support roles'],
    entryDomestic: 'Pre-Training Review and suitability assessment apply. Contact admissions for current requirements.',
    entryInternational: 'Academic, English and visa requirements apply. Confirm details during application.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Work placement arrangements apply. Confirm current requirements with the college.',
    feesNote: 'Fee information varies by intake and study mode. Request a current fee schedule.',
    image:
      '/img/site/photo-1609840114035-3c981b782dfe.jpg',
    faqs: [],
    related: ['hlt55118'],
  },
  {
    id: 'chc33021',
    slug: 'certificate-iii-in-individual-support',
    title: 'Certificate III in Individual Support',
    vetCode: 'CHC33021',
    cricos: '119730M',
    category: 'aged-care',
    level: 'Certificate III',
    duration: '26 weeks',
    campuses: ['spencer', 'perth'],
    overview:
      'Foundational qualification for supporting people in aged care and community settings with person-centred practice.',
    description:
      'Students learn to provide individualised support that promotes independence, dignity and wellbeing. Work placement is a required component.',
    learn: [
      'Person-centred support practices',
      'Communication with clients and families',
      'Safe work and infection control',
      'Support planning foundations',
    ],
    career: ['Individual Support Worker', 'Aged Care Support Worker', 'Home and Community Care roles'],
    entryDomestic: 'Pre-Training Review and LLND assessment apply.',
    entryInternational: 'Academic, English and visa requirements apply for CRICOS enrolment.',
    english: 'English language requirements apply for international students.',
    placement: 'Work placement is a required component of this course.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $3,500 (2026 price list), plus enrolment and material fees. Fees are subject to change.',
    image: '/img/courses/certificate-iii-individual-support.jpg',
    faqs: [],
    related: ['chc43015', 'chc52025', 'hlt54121'],
  },
  {
    id: 'chc43015',
    slug: 'certificate-iv-in-ageing-support',
    title: 'Certificate IV in Ageing Support',
    vetCode: 'CHC43015',
    cricos: '106553H',
    category: 'aged-care',
    level: 'Certificate IV',
    duration: '36 weeks (34 tuition + 2 holiday)',
    campuses: ['spencer', 'perth'],
    overview:
      'Advanced aged care pathway preparing workers to support older people with complex needs and coordinate care activities.',
    description:
      'Training includes hands-on teaching and learning with work placement. Graduates develop capability for more autonomous aged care support roles.',
    learn: [
      'Complex care support for older people',
      'Care coordination foundations',
      'Dementia and palliative care awareness',
      'Team communication and documentation',
    ],
    career: ['Ageing Support Worker', 'Personal Care Worker', 'Residential aged care roles'],
    entryDomestic: 'Pre-Training Review and suitability assessment apply.',
    entryInternational: 'Academic, English and visa requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Work placement is a required component.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $4,300 (2026 price list), plus enrolment and material fees. Fees are subject to change.',
    image: '/img/courses/certificate-iv-ageing-support.jpg',
    faqs: [],
    related: ['chc33021', 'chc52025'],
  },
  {
    id: 'chc52025',
    slug: 'diploma-of-community-services',
    title: 'Diploma of Community Services',
    vetCode: 'CHC52025',
    cricos: '120060A',
    category: 'aged-care',
    level: 'Diploma',
    duration: '78 weeks (64 tuition + 14 holiday)',
    campuses: ['spencer', 'perth'],
    overview:
      'Community services pathway developing skills for case management, advocacy and support coordination roles.',
    description:
      'Students develop professional practice for community services environments with practical learning and placement requirements.',
    learn: [
      'Case management and referral practices',
      'Community development foundations',
      'Ethical and legal responsibilities',
      'Client advocacy and support planning',
    ],
    career: ['Community Services Worker', 'Case Worker', 'Support Coordinator roles'],
    entryDomestic: 'Pre-Training Review and LLND assessment apply.',
    entryInternational: 'Academic, English and visa requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Work placement requirements apply. Confirm current hours with admissions.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $12,000 (2026 price list), plus enrolment and material fees. Fees are subject to change.',
    image: '/img/courses/diploma-of-community-services.jpg',
    faqs: [],
    related: ['chc33021', 'chc43015'],
  },
  {
    id: 'hlt37525',
    slug: 'certificate-iii-in-pathology',
    title: 'Certificate III in Pathology',
    vetCode: 'HLT37525',
    cricos: '120147E',
    category: 'pathology',
    level: 'Certificate III',
    duration: '24 weeks',
    campuses: ['spencer', 'perth'],
    overview:
      'This qualification reflects the role of pathology collectors and assistants who receive, collect and dispatch specimens and perform routine pathology procedures under general supervision.',
    description:
      'Delivery includes classroom learning, practical laboratory activities, simulation and assessment. Learning is organised to progress from workplace foundations through laboratory practice and specimen processing. Weekly schedule includes 20 scheduled contact hours for CRICOS delivery requirements.',
    learn: [
      'Specimen collection and dispatch processes',
      'Routine pathology assistance procedures',
      'Communication and customer service in pathology settings',
      'Laboratory support practices',
      'Safe work and quality procedures',
    ],
    career: [
      'Pathology Assistant',
      'Laboratory Assistant',
      'Specimen Reception Officer',
      'Pathology Support Officer',
      'Laboratory Support Worker',
      'Medical Laboratory Support Assistant',
    ],
    entryDomestic:
      'Minimum age 18 years. Satisfactory completion of Australian Year 11 or equivalent. Pre-Training Review and LLND assessment (AQF Level 3 aligned). Physical capability to perform procedures is required.',
    entryInternational:
      'English requirement (IELTS 6.0 or equivalent), academic equivalent to Year 11, and compliance with student visa requirements. Pre-Training Review and LLND assessment apply.',
    english: 'IELTS 6.0 or equivalent for international students, unless otherwise accepted by the college.',
    placement:
      'No mandatory work placement requirement applies for the Pathology Assistance specialisation. Optional workplace-based learning may have additional compliance requirements.',
    feesNote: 'Fee information varies by campus and intake. Request a current fee schedule from admissions.',
    image: '/img/courses/certificate-iii-pathology.jpg',
    faqs: [
      {
        q: 'Is work placement mandatory?',
        a: 'No mandatory work placement requirement applies to this pathology assistance specialisation.',
      },
      {
        q: 'Does completion guarantee employment?',
        a: 'Completion provides industry-recognised competencies but does not guarantee employment.',
      },
    ],
    related: ['hlt54121', 'chc33021'],
  },
  {
    id: 'aur30620',
    slug: 'certificate-iii-light-vehicle-mechanical',
    title: 'Certificate III in Light Vehicle Mechanical Technology',
    vetCode: 'AUR30620',
    cricos: '103671D',
    category: 'automotive',
    level: 'Certificate III',
    duration: '56 weeks (51 tuition + 5 holiday)',
    campuses: ['spencer'],
    overview:
      'Mechanical stream foundation qualification delivered in a state-of-the-art automotive workshop that simulates real workplace conditions.',
    description:
      'Students develop light vehicle mechanical service and repair skills through practical workshop training and structured assessment.',
    learn: [
      'Light vehicle mechanical systems',
      'Service and repair procedures',
      'Diagnostic foundations',
      'Workshop safety and quality practices',
    ],
    career: ['Light Vehicle Mechanical Technician', 'Automotive service roles'],
    entryDomestic: 'Pre-Training Review and suitability assessment apply.',
    entryInternational: 'Academic, English and visa requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Practical workshop training is central to delivery. Confirm any external placement requirements with admissions.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $8,900 (2026 price list), plus enrolment and material fees. Fees are subject to change.',
    image: '/img/courses/certificate-iii-light-vehicle.jpg',
    faqs: [],
    related: ['aur40216', 'aur50216', 'aur30320'],
  },
  {
    id: 'aur30320',
    slug: 'certificate-iii-automotive-electrical',
    title: 'Certificate III in Automotive Electrical Technology',
    vetCode: 'AUR30320',
    cricos: '105046B',
    category: 'automotive',
    level: 'Certificate III',
    duration: '56 weeks (47 tuition + 9 holiday)',
    campuses: ['spencer'],
    overview:
      'Electrical stream foundation qualification focusing on automotive electrical systems and workshop practice.',
    description:
      'Students build skills across automotive electrical diagnosis and service in an industry-simulated workshop environment.',
    learn: [
      'Automotive electrical systems',
      'Testing and repair procedures',
      'Workshop safety',
      'Technical communication',
    ],
    career: ['Automotive Electrical Technician', 'Automotive electrical service roles'],
    entryDomestic: 'Pre-Training Review and suitability assessment apply.',
    entryInternational: 'Academic, English and visa requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Practical workshop training is central to delivery.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $8,900 (2026 price list), plus enrolment and material fees. Fees are subject to change.',
    image: '/img/courses/certificate-iii-auto-electrical.jpg',
    faqs: [],
    related: ['aur40620', 'aur30620'],
  },
  {
    id: 'aur40216',
    slug: 'certificate-iv-automotive-mechanical-diagnosis',
    title: 'Certificate IV in Automotive Mechanical Diagnosis',
    vetCode: 'AUR40216',
    cricos: '091661J',
    category: 'automotive',
    level: 'Certificate IV',
    duration: '24 weeks (22 tuition + 2 holiday)',
    campuses: ['spencer'],
    overview:
      'Advanced mechanical diagnosis pathway. Pre-requisite completion of AUR30620 is required for packaged progression.',
    description:
      'Builds diagnostic capability for complex mechanical faults using workshop-based practical training.',
    learn: [
      'Advanced mechanical diagnosis',
      'Complex fault finding',
      'Technical reporting',
    ],
    career: ['Automotive Diagnostic Technician', 'Senior mechanical workshop roles'],
    entryDomestic: 'Pre-requisite: completion of AUR30620 (for packaged pathway). Confirm current entry with admissions.',
    entryInternational: 'Pre-requisite and CRICOS entry requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Workshop-based practical training applies.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $4,000 (2026 price list), plus material fees where applicable. Fees are subject to change.',
    image: '/img/courses/certificate-iv-auto-mechanical-diagnosis.jpg',
    faqs: [],
    related: ['aur30620', 'aur50216'],
  },
  {
    id: 'aur40620',
    slug: 'certificate-iv-automotive-electrical',
    title: 'Certificate IV in Automotive Electrical Technology',
    vetCode: 'AUR40620',
    cricos: '103588K',
    category: 'automotive',
    level: 'Certificate IV',
    duration: '24 weeks (22 tuition + 2 holiday)',
    campuses: ['spencer'],
    overview:
      'Advanced automotive electrical pathway. Pre-requisite completion of AUR30320 is required for packaged progression.',
    description:
      'Develops higher-level electrical diagnosis and repair skills in a simulated workplace workshop.',
    learn: [
      'Advanced automotive electrical diagnosis',
      'Complex electrical system repair',
      'Technical problem solving',
    ],
    career: ['Automotive Electrical Specialist', 'Senior electrical workshop roles'],
    entryDomestic: 'Pre-requisite: completion of AUR30320 (for packaged pathway). Confirm current entry with admissions.',
    entryInternational: 'Pre-requisite and CRICOS entry requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Workshop-based practical training applies.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $4,000 (2026 price list), plus material fees where applicable. Fees are subject to change.',
    image: '/img/courses/certificate-iv-auto-electrical.jpg',
    faqs: [],
    related: ['aur30320', 'aur50216'],
  },
  {
    id: 'aur50216',
    slug: 'diploma-of-automotive-technology',
    title: 'Diploma of Automotive Technology',
    vetCode: 'AUR50216',
    cricos: '105047A',
    category: 'automotive',
    level: 'Diploma',
    duration: '24 weeks (21 tuition + 3 holiday)',
    campuses: ['spencer'],
    overview:
      'Diploma-level automotive technology pathway. Pre-requisite completion of AUR40216 is required for packaged progression.',
    description:
      'Extends technical capability for advanced automotive technology practice through workshop-based learning.',
    learn: [
      'Advanced automotive technology applications',
      'Technical leadership foundations',
      'Complex systems analysis',
    ],
    career: ['Automotive Technician (advanced)', 'Technical specialist pathways'],
    entryDomestic: 'Pre-requisite: completion of AUR40216 (for packaged pathway). Confirm current entry with admissions.',
    entryInternational: 'Pre-requisite and CRICOS entry requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Workshop-based practical training applies.',
    feesNote:
      'Domestic Melbourne indicative tuition: AUD $4,000 (2026 price list), plus material fees where applicable. Fees are subject to change.',
    image: '/img/courses/diploma-of-automotive-technology.jpg',
    faqs: [],
    related: ['aur40216', 'aur30620'],
  },
  {
    id: 'oba-preparation',
    slug: 'oba-preparation-course',
    title: 'OBA Preparation Course',
    vetCode: 'Non-AQF Preparation Program',
    cricos: null,
    category: 'internationally-qualified-nurses',
    level: 'Professional Preparation',
    duration: '10 weeks intensive structure (4 weeks MCQ + 4 weeks OSCE + 2 weeks internship)',
    campuses: ['spencer'],
    overview:
      'Menzies has taught over 4,000 international nursing students in Australia since 2014. This intensive program assists internationally qualified nurses and midwives (IQNMs) to prepare for the Outcome Based Assessment (OBA).',
    description:
      'Program structure includes: 4 weeks online theoretical preparation for Stage 1 MCQ; 4 weeks face-to-face practical preparation in Melbourne for Stage 2 OSCE; and 2 weeks internship at an Australian healthcare facility after successful registration with NMBA.',
    learn: [
      'MCQ exam preparation for OBA Stage 1',
      'OSCE practical preparation at Menzies Healthcare Simulation Centre',
      'Australian nursing practice readiness',
      'Supervised internship after NMBA registration',
    ],
    career: [
      'Pathway toward Registered Nurse practice in Australia (subject to NMBA registration)',
      'Post-registration internship experience arranged by Menzies',
    ],
    entryDomestic: 'Designed for internationally qualified nurses and midwives. Contact admissions for suitability.',
    entryInternational:
      'Applicants must provide an AHPRA approval letter indicating stream of entry; evidence of English language proficiency as specified by NMBA; and required vaccination/immunisation evidence prior to internship commencement.',
    english:
      'English language proficiency as specified by the Nursing and Midwifery Board of Australia registration standards.',
    placement:
      '2-week post-registration internship at an Australian healthcare facility arranged and managed by Menzies and supervised by a Registered Nurse facilitator.',
    feesNote:
      'Published program fee (as of Feb 2023 reference on source page): Total AUD $10,000 including tuition/material/placement allocation components and AUD $500 non-refundable enrolment fee. Initial deposit AUD $5,000 to confirm enrolment; remaining AUD $5,000 after passing MCQ. Fees are subject to change — confirm current pricing before applying.',
    image: '/img/courses/oba-preparation.jpg',
    faqs: [
      {
        q: 'What are the program stages?',
        a: 'Stage 1 MCQ online preparation, Stage 2 OSCE face-to-face preparation in Melbourne, then a 2-week internship after successful NMBA registration.',
      },
      {
        q: 'Are intakes available monthly?',
        a: 'Monthly intake dates are available for Stage 1 MCQ preparation. Stage 2 commencement depends on visa approval and arrival date.',
      },
    ],
    related: ['hlt54121'],
  },
  {
    id: 'dual-automotive',
    slug: 'dual-automotive-qualification-package',
    title: 'Dual Automotive Qualification Package Electrical + Mechanical Stream',
    vetCode: '',
    cricos: null,
    category: 'automotive',
    level: 'Package',
    duration: '',
    campuses: ['spencer'],
    overview:
      'Menzies College is the only RTO in Victoria to deliver the Automotive Electrical and Automotive Mechanical Dual Qualification package.',
    description:
      'A packaged electrical and mechanical automotive pathway combining Certificate III, Certificate IV and Diploma stages with credit transfer progression.',
    learn: [
      'Automotive electrical diagnosis and repair',
      'Light vehicle mechanical service and repair',
      'Advanced diagnostic practice',
      'Workshop safety and quality practices',
    ],
    career: [
      'Automotive Electrical Technician',
      'Light Vehicle Mechanical Technician',
      'Dual-skilled automotive workshop roles',
    ],
    entryDomestic: 'Individual qualification entry requirements apply. Confirm current packaging with admissions.',
    entryInternational: 'Individual qualification and CRICOS entry requirements apply.',
    english: 'English language requirements apply for international enrolments.',
    placement: 'Workshop-based practical training applies across the packaged pathway.',
    feesNote: 'Package fees vary by intake and study mode. Request a current fee schedule from admissions.',
    image: '/img/courses/dual-automotive-package.jpg',
    faqs: [],
    related: ['aur30320', 'aur30620', 'aur40620', 'aur40216', 'aur50216'],
  },
]

export function getCategory(slug) {
  return categories.find((c) => c.slug === slug)
}

export function getCoursesByCategory(slug) {
  return courses.filter((c) => c.category === slug)
}

export function getCourse(slug) {
  return courses.find((c) => c.slug === slug)
}

export function searchCourses(query = '', category = 'all') {
  const q = query.trim().toLowerCase()
  return courses.filter((course) => {
    const matchCategory = category === 'all' || course.category === category
    const matchQuery =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.vetCode.toLowerCase().includes(q) ||
      (course.cricos || '').toLowerCase().includes(q) ||
      course.overview.toLowerCase().includes(q)
    return matchCategory && matchQuery
  })
}
