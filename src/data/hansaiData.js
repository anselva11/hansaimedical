export const BRAND = {
  name: 'HANSAI MEDICAL CENTER',
  shortName: 'Hansai Medical Center',
  tagline: 'Your Health, Our Priority.',
  logoUrl: '/assets/hansai-logo.png',
  corporateEmailPlaceholder: '[corporate@hansaimedical.example — Placeholder]',
  corporatePhonePlaceholder: '[+62 (Placeholder) — Corporate Office]',
  corporateAddressPlaceholder: '[Corporate Headquarters Address Placeholder — Indonesia]',
};

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Our Facilities', id: 'facilities' },
  { label: 'Medical Services', id: 'services' },
  { label: 'Doctors', id: 'doctors' },
  { label: 'News & Updates', id: 'news' },
  { label: 'Contact', id: 'contact' },
];

export const CORE_VALUES = [
  {
    title: 'Patient-Centered Care',
    description:
      'Every clinical pathway and hospital environment is structured around patient dignity, safety, and transparent communication.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Professional Excellence',
    description:
      'Disciplined clinical standards supported by qualified medical professionals, nurses, and allied healthcare teams.',
    icon: 'Award',
  },
  {
    title: 'Medical Integrity',
    description:
      'Evidence-based diagnoses, ethical medical governance, and honest clinical guidance in every consultation.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Innovation in Healthcare',
    description:
      'Modern medical equipment and structured care workflows designed to deliver timely, accurate clinical support.',
    icon: 'Activity',
  },
  {
    title: 'Accessible Healthcare',
    description:
      'Connecting communities in West Java and East Kalimantan with reliable hospital and outpatient clinic care.',
    icon: 'MapPin',
  },
];

export const FACILITIES = {
  bogor: {
    id: 'bogor',
    code: 'FACILITY 01',
    name: 'Hansai Hospital',
    fullName: 'Hansai Hospital — Bogor',
    category: 'Hospital',
    location: 'Bogor, West Java, Indonesia',
    shortLocation: 'Bogor, West Java',
    description:
      'Hansai Hospital Bogor is designed to provide comprehensive healthcare services through professional medical teams, modern medical facilities, and patient-centered treatment.',
    extendedOverview:
      'As Hansai Medical Center’s hospital facility in Bogor, West Java, Hansai Hospital delivers integrated inpatient, outpatient, specialist, diagnostic, and emergency care within a modern clinical campus built for safety and recovery.',
    heroImage: '/assets/hansai-hospital-bogor.jpeg',
    ctaLabel: 'Explore Hansai Hospital',
    showcase: [
      {
        title: 'Hospital Exterior',
        caption: 'Modern multi-story hospital architecture with dedicated emergency and outpatient access.',
        image: '/assets/hansai-hospital-bogor.jpeg',
      },
      {
        title: 'Hospital Lobby',
        caption: 'Main reception and patient registration concourse designed for smooth check-in and wayfinding.',
        image: '/assets/hansai-lobby.jpeg',
      },
      {
        title: 'Patient Rooms',
        caption: 'Clean, sunlit inpatient care rooms equipped for comfortable recovery and family accompaniment.',
        image: '/assets/hansai-inpatient-room.jpeg',
      },
      {
        title: 'Emergency Department',
        caption: 'Dedicated acute triage and trauma care bay prepared for rapid emergency stabilization.',
        image: '/assets/emergency-dept.jpg',
      },
      {
        title: 'Medical Examination Rooms',
        caption: 'Structured clinical examination suites supporting accurate physical and diagnostic assessments.',
        image: '/assets/consultation-room.jpg',
      },
      {
        title: 'Specialist Consultation Areas',
        caption: 'Private consultation spaces where specialist physicians review care plans with patients and families.',
        image: '/assets/about-medical-team.jpg',
      },
    ],
    services: [
      {
        name: 'General Medical Services',
        summary: 'Primary medical evaluations, acute illness care, and coordinated referrals within the hospital.',
      },
      {
        name: 'Specialist Consultations',
        summary: 'Targeted specialist outpatient consultations across key clinical disciplines (confirmed roster pending).',
      },
      {
        name: 'Inpatient Care',
        summary: 'Monitored inpatient ward accommodations with continuous nursing care and physician rounding.',
      },
      {
        name: 'Outpatient Care',
        summary: 'Scheduled polyclinic visits, follow-up care, and ambulatory treatment programs.',
      },
      {
        name: 'Emergency Services',
        summary: 'Urgent medical response and emergency stabilization supported by hospital acute-care infrastructure.',
      },
      {
        name: 'Medical Check-Up',
        summary: 'Structured preventive health screening packages for individuals and corporate teams.',
      },
      {
        name: 'Diagnostic Services',
        summary: 'Clinical laboratory and diagnostic support integrated with physician consultations.',
      },
    ],
    contactPlaceholder: {
      address: '[Street Address Placeholder — Bogor, West Java, Indonesia]',
      phone: '[+62 (Placeholder) — Hansai Hospital Bogor Telephone]',
      email: '[bogor.hospital@hansaimedical.example — Placeholder]',
      hours: '[Operating Hours Placeholder — Hospital & Emergency Hours Pending Confirmation]',
      mapLabel: 'Google Maps Embed Placeholder — Bogor, West Java',
      coordinatesNote: 'Coordinates & street address will be published upon final confirmation.',
    },
  },
  samarinda: {
    id: 'samarinda',
    code: 'FACILITY 02',
    name: 'Hansai Medical Clinic',
    fullName: 'Hansai Medical Clinic — Samarinda',
    category: 'Medical Clinic',
    location: 'Samarinda, East Kalimantan, Indonesia',
    shortLocation: 'Samarinda, East Kalimantan',
    description:
      'Hansai Medical Clinic Samarinda provides accessible outpatient healthcare services, general medical consultations, basic examinations, and preventive healthcare for individuals and families.',
    extendedOverview:
      'Operating as an outpatient medical clinic in Samarinda, East Kalimantan, Hansai Medical Clinic focuses on attentive primary care, family health consultations, basic medical examinations, and preventive check-up services in an approachable community setting.',
    heroImage: '/assets/hansai-clinic-samarinda.jpeg',
    ctaLabel: 'Explore Hansai Medical Clinic',
    showcase: [
      {
        title: 'Clinic Exterior',
        caption: 'Accessible community medical clinic building with convenient patient arrival and parking.',
        image: '/assets/hansai-clinic-samarinda.jpeg',
      },
      {
        title: 'Reception & Waiting Area',
        caption: 'Calm, welcoming registration counter and seating area for outpatient visits.',
        image: '/assets/hansai-lobby.jpeg',
      },
      {
        title: 'Doctor Consultation Room',
        caption: 'Private general practitioner consultation suite for thorough, unhurried patient discussions.',
        image: '/assets/consultation-room.jpg',
      },
      {
        title: 'Medical Examination Room',
        caption: 'Clean examination space outfitted for baseline vital monitoring and physical assessments.',
        image: '/assets/clinic-treatment-room.jpg',
      },
      {
        title: 'Treatment Room',
        caption: 'Dedicated outpatient treatment and preventive screening room for routine clinical procedures.',
        image: '/assets/clinic-treatment-room.jpg',
      },
    ],
    services: [
      {
        name: 'General Practitioner',
        summary: 'Accessible first-line medical consultations for everyday health concerns and acute outpatient symptoms.',
      },
      {
        name: 'Medical Consultation',
        summary: 'Structured one-on-one health evaluations, symptom assessment, and ongoing care guidance.',
      },
      {
        name: 'Basic Medical Examination',
        summary: 'Essential physical assessments, vital sign monitoring, and foundational outpatient clinical checks.',
      },
      {
        name: 'Health Screening',
        summary: 'Preventive medical check-up screenings tailored for early detection and routine wellness tracking.',
      },
      {
        name: 'Family Healthcare',
        summary: 'Continuity of primary care for adults, parents, and multi-generational households in Samarinda.',
      },
      {
        name: 'Corporate Healthcare',
        summary: 'Employee medical check-ups and outpatient workplace wellness partnerships for local businesses.',
      },
    ],
    contactPlaceholder: {
      address: '[Street Address Placeholder — Samarinda, East Kalimantan, Indonesia]',
      phone: '[+62 (Placeholder) — Hansai Medical Clinic Samarinda Telephone]',
      email: '[samarinda.clinic@hansaimedical.example — Placeholder]',
      hours: '[Operating Hours Placeholder — Outpatient Clinic Hours Pending Confirmation]',
      mapLabel: 'Google Maps Embed Placeholder — Samarinda, East Kalimantan',
      coordinatesNote: 'Coordinates & street address will be published upon final confirmation.',
    },
  },
};

export const MEDICAL_SERVICES = [
  {
    id: 'general-medicine',
    title: 'General Medicine',
    icon: 'Stethoscope',
    availableAt: ['bogor', 'samarinda'],
    shortDescription:
      'Primary medical consultations, general health evaluations, and coordinated treatment plans delivered by dedicated physicians.',
    facilityNotes: {
      bogor: 'Available as General Medical Services at Hansai Hospital — Bogor.',
      samarinda: 'Available via General Practitioner services at Hansai Medical Clinic — Samarinda.',
    },
  },
  {
    id: 'specialist-care',
    title: 'Specialist Care',
    icon: 'UserCheck',
    availableAt: ['bogor'],
    shortDescription:
      'Focused specialist consultations across core hospital medical disciplines with multidisciplinary coordination.',
    facilityNotes: {
      bogor: 'Available exclusively at Hansai Hospital — Bogor.',
    },
  },
  {
    id: 'emergency-trauma',
    title: 'Emergency & Trauma Care',
    icon: 'Ambulance',
    availableAt: ['bogor'],
    shortDescription:
      'Hospital-based acute emergency assessment, stabilization, and urgent trauma support infrastructure.',
    facilityNotes: {
      bogor: 'Available exclusively at Hansai Hospital — Bogor.',
    },
  },
  {
    id: 'inpatient-services',
    title: 'Inpatient Services',
    icon: 'BedDouble',
    availableAt: ['bogor'],
    shortDescription:
      'Monitored inpatient ward rooms providing continuous nursing supervision and supportive recovery environments.',
    facilityNotes: {
      bogor: 'Available exclusively at Hansai Hospital — Bogor.',
    },
  },
  {
    id: 'outpatient-services',
    title: 'Outpatient Services',
    icon: 'ClipboardList',
    availableAt: ['bogor', 'samarinda'],
    shortDescription:
      'Scheduled clinic and polyclinic consultations, follow-up care, and non-admitted medical treatments.',
    facilityNotes: {
      bogor: 'Available at Hansai Hospital — Bogor Outpatient Clinics.',
      samarinda: 'Core outpatient model at Hansai Medical Clinic — Samarinda.',
    },
  },
  {
    id: 'medical-checkup',
    title: 'Medical Check-Up',
    icon: 'HeartPulse',
    availableAt: ['bogor', 'samarinda'],
    shortDescription:
      'Structured individual and corporate health screening assessments supporting proactive wellness monitoring.',
    facilityNotes: {
      bogor: 'Comprehensive hospital check-up packages at Hansai Hospital — Bogor.',
      samarinda: 'Health screening & basic medical check-ups at Hansai Medical Clinic — Samarinda.',
    },
  },
  {
    id: 'diagnostic-services',
    title: 'Diagnostic Services',
    icon: 'Microscope',
    availableAt: ['bogor'],
    shortDescription:
      'Hospital-integrated clinical diagnostic and laboratory testing supporting timely medical decision-making.',
    facilityNotes: {
      bogor: 'Full hospital diagnostic services at Hansai Hospital — Bogor (basic examinations offered at Samarinda Clinic).',
    },
  },
  {
    id: 'preventive-healthcare',
    title: 'Preventive Healthcare',
    icon: 'ShieldPlus',
    availableAt: ['bogor', 'samarinda'],
    shortDescription:
      'Long-term health risk screening, family wellness counseling, and corporate preventive care programs.',
    facilityNotes: {
      bogor: 'Preventive screening programs available at Hansai Hospital — Bogor.',
      samarinda: 'Family & Corporate Healthcare programs at Hansai Medical Clinic — Samarinda.',
    },
  },
];

export const DOCTOR_PROFILES = [
  {
    id: 'doc-01',
    slotLabel: 'Internal Medicine',
    photo: '/assets/doctors/doctor-1.jpeg',
    name: 'dr. Lintang Pratama, Sp.PD',
    specialization: 'Internal Medicine Specialist (Sp.PD)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-02',
    slotLabel: 'Pediatrics',
    photo: '/assets/doctors/doctor-2.jpeg',
    name: 'dr. Natasya Neri, Sp.A',
    specialization: 'Pediatrician (Sp.A)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-03',
    slotLabel: 'Internal Medicine',
    photo: '/assets/doctors/doctor-3.jpeg',
    name: 'dr. Bagus Putra, Sp.PD',
    specialization: 'Internal Medicine Specialist (Sp.PD)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-04',
    slotLabel: 'Neurology',
    photo: '/assets/doctors/doctor-4.jpeg',
    name: 'dr. Fajar Lesmana, Sp.N',
    specialization: 'Neurology Specialist (Sp.N)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-05',
    slotLabel: 'General Practice',
    photo: '/assets/doctors/doctor-5.jpeg',
    name: 'dr. Dian Lestari',
    specialization: 'General Practitioner (Dokter Umum)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'samarinda',
    facilityName: 'Hansai Medical Clinic — Samarinda',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-06',
    slotLabel: 'Medical Specialist',
    photo: '/assets/doctors/doctor-6.jpeg',
    name: 'dr. Annisa Putri, Sp.M',
    specialization: 'Medical Specialist (Sp.M)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-07',
    slotLabel: 'Obstetrics & Gynecology',
    photo: '/assets/doctors/doctor-7.jpeg',
    name: 'dr. Nani Riana, Sp.OG',
    specialization: 'Obstetrics & Gynecology Specialist (Sp.OG)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
  {
    id: 'doc-08',
    slotLabel: 'Pediatrics',
    photo: '/assets/doctors/doctor-8.jpeg',
    name: 'dr. Clarissa Utama, Sp.A',
    specialization: 'Pediatrician (Sp.A)',
    credentials: '[Medical Credentials & License No. — Pending Confirmation]',
    facilityId: 'bogor',
    facilityName: 'Hansai Hospital — Bogor',
    schedulePlaceholder: '[Consultation Schedule — To Be Confirmed]',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Patient-Focused Services',
    description:
      'Clear communication, attentive bedside manner, and respectful support from registration through follow-up.',
  },
  {
    title: 'Professional Medical Teams',
    description:
      'Physicians, nurses, and clinical support staff guided by strict clinical governance and continuous training.',
  },
  {
    title: 'Modern Healthcare Facilities',
    description:
      'Purpose-built hospital and outpatient clinic environments designed for hygiene, clarity, and clinical efficiency.',
  },
  {
    title: 'Comfortable Medical Environment',
    description:
      'Calm waiting lounges, bright consultation suites, and clean inpatient recovery rooms for patients and families.',
  },
  {
    title: 'Integrated Healthcare Network',
    description:
      'Coordinated corporate identity linking hospital care in Bogor with accessible clinic care in Samarinda.',
  },
  {
    title: 'Commitment to Medical Excellence',
    description:
      'Uncompromising focus on patient safety, accurate diagnostics, and ethical medical standards.',
  },
];

export const NEWS_CATEGORIES = [
  'All',
  'Healthcare News',
  'Medical Education',
  'Health Tips',
  'Company Updates',
  'Community Health Programs',
];

export const NEWS_ARTICLES = [
  {
    id: 'news-1',
    category: 'Company Updates',
    title: 'Hansai Medical Center Strengthens Regional Access Across Bogor and Samarinda',
    excerpt:
      'Aligning hospital care in West Java with accessible outpatient family medicine in East Kalimantan under one trusted clinical standard.',
    datePlaceholder: '[Publication Date Placeholder]',
    readTime: 'Editorial Update',
    image: '/assets/hansai-hospital-bogor.jpeg',
    content: [
      'Hansai Medical Center continues to structure its healthcare network around two distinct, complementary care models: comprehensive hospital care at Hansai Hospital in Bogor and accessible outpatient medical care at Hansai Medical Clinic in Samarinda.',
      'By separating hospital-grade inpatient, emergency, and specialist services from community outpatient primary care, each facility focuses on delivering safe, appropriate care tailored to local patient needs.',
      'Note: Specific operational milestones, official launch announcements, and confirmed schedules will be updated in this editorial space.',
    ],
  },
  {
    id: 'news-2',
    category: 'Healthcare News',
    title: 'The Role of Structured Primary Care in Early Preventive Screening',
    excerpt:
      'How routine outpatient consultations and baseline health screenings help identify preventable risk factors earlier.',
    datePlaceholder: '[Publication Date Placeholder]',
    readTime: 'Clinical Brief',
    image: '/assets/clinic-treatment-room.jpg',
    content: [
      'Regular baseline assessments—including blood pressure checks, metabolic screening, and physician lifestyle reviews—form the cornerstone of effective preventive medicine.',
      'At Hansai Medical Clinic Samarinda and the Medical Check-Up unit at Hansai Hospital Bogor, patients can access structured screening pathways designed for clarity and continuity.',
    ],
  },
  {
    id: 'news-3',
    category: 'Medical Education',
    title: 'Understanding When to Visit an Outpatient Clinic vs. a Hospital Emergency Department',
    excerpt:
      'A practical patient guide to choosing between primary outpatient consultations and urgent hospital acute care.',
    datePlaceholder: '[Publication Date Placeholder]',
    readTime: 'Patient Guide',
    image: '/assets/emergency-dept.jpg',
    content: [
      'Knowing which level of care fits your symptoms helps ensure timely treatment. Routine consultations, mild infections, and preventive check-ups are ideally suited for an outpatient medical clinic.',
      'Acute chest pain, severe trauma, difficulty breathing, or conditions requiring continuous monitoring and diagnostic imaging require a hospital facility such as Hansai Hospital Bogor.',
    ],
  },
  {
    id: 'news-4',
    category: 'Health Tips',
    title: 'Preparing Effectively for Your Annual Medical Check-Up',
    excerpt:
      'Simple preparation steps—including medication lists, fasting guidance, and symptom notes—to maximize your consultation.',
    datePlaceholder: '[Publication Date Placeholder]',
    readTime: 'Wellness Guide',
    image: '/assets/consultation-room.jpg',
    content: [
      'Bringing an accurate list of current medications, past diagnostic reports, and specific health questions enables your physician to provide thorough, personalized recommendations.',
      'Always confirm fasting or preparation instructions directly with your chosen Hansai facility prior to your appointment.',
    ],
  },
  {
    id: 'news-5',
    category: 'Community Health Programs',
    title: 'Supporting Workplace & Family Wellness Through Structured Health Screenings',
    excerpt:
      'Overview of how outpatient corporate healthcare and family medicine programs support healthier communities.',
    datePlaceholder: '[Publication Date Placeholder]',
    readTime: 'Community Program',
    image: '/assets/about-medical-team.jpg',
    content: [
      'Preventive corporate health checks and accessible family practitioner visits help reduce long-term health burdens across local workplaces and households.',
      'Details on upcoming community health programs and corporate partnerships in Bogor and Samarinda will be announced once confirmed.',
    ],
  },
];
