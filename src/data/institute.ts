export interface PhoneLineConfig {
  id: string;
  label: string;
  number: string;
  /**
   * Set to `true` only after institute management confirms WhatsApp is active
   * on this official phone number.
   */
  whatsappConfirmed: boolean;
}

export interface FacultyMember {
  id: string;
  fullName: string;
  designation: string;
  subject: string;
  introduction: string;
  photoUrl: string | null;
  isPlaceholder: boolean;
}

export interface ResultCategory {
  id: string;
  title: string;
  subtitle: string;
  statusMessage: string;
  entries: Array<{
    id: string;
    title: string;
    detail: string;
    year: string;
  }>;
}

export type GalleryCategory =
  | 'All'
  | 'Campus'
  | 'Classrooms'
  | 'Teaching Activities'
  | 'Student Activities'
  | 'Institute Events'
  | 'Achievements';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  imageUrl: string;
  alt: string;
  isSampleImage: boolean;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'YouTube' | 'LinkedIn';
  handle?: string;
  url: string | null;
}

export interface InstituteConfig {
  instituteName: string;
  shortName: string;
  acronym: string;
  establishedYear: string;
  locationCity: string;
  locationState: string;
  tagline: string;
  heroHeading: string;
  heroDescription: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroImageIsSample: boolean;
  /**
   * Official institute circular logo supplied by institute management.
   */
  officialLogoUrl: string | null;
  phoneNumbers: readonly [string, string, string];
  contactLines: PhoneLineConfig[];
  googleMaps: string;
  instagram: {
    handle: string;
    profileUrl: string;
    cleanUrl: string;
  };
  address: {
    isConfirmed: boolean;
    displayText: string;
    landmarkNote: string;
  };
  email: {
    isConfirmed: boolean;
    value: string | null;
    placeholderText: string;
  };
  officeHours: {
    isConfirmed: boolean;
    displayText: string;
  };
  about: {
    overview: string;
    aimStatement: string;
    vision: string;
    mission: string;
    teachingApproach: string[];
    educationalValues: Array<{
      title: string;
      description: string;
    }>;
    institutionalFacts: Array<{
      label: string;
      value: string;
    }>;
  };
  whyChooseUs: Array<{
    index: string;
    title: string;
    description: string;
    iconKey: 'book' | 'target' | 'clipboard' | 'compass' | 'users' | 'award';
  }>;
  results: {
    emptyNotice: string;
    privacyNotice: string;
    categories: ResultCategory[];
  };
  faculty: {
    updateNotice: string;
    members: FacultyMember[];
  };
  gallery: {
    sampleNotice: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  socialLinks: SocialLink[];
}

const OFFICIAL_PHONE_NUMBERS = ['9988844844', '7989971271', '7386865209'] as const;

export const INSTITUTE_CONFIG: InstituteConfig = {
  instituteName: 'LATHA INSTITUTE OF NAVODAYA & SAINIK (LIONS)',
  shortName: 'Latha Institute',
  acronym: 'LIONS',
  establishedYear: '2008',
  locationCity: 'Mandamarri',
  locationState: 'Telangana',
  tagline: 'Navodaya (JNVST), Sainik School (AISSEE) & Rashtriya Military Schools (RMS) Coaching · Since 2008',
  heroHeading: "BUILDING TOMORROW'S LEADERS TODAY",
  heroDescription:
    'Dedicated guidance, structured learning and focused preparation for students aspiring to enter Jawahar Navodaya Vidyalaya (JNVST), Sainik Schools (AISSEE), and Rashtriya Military Schools (RMS).',
  heroImageUrl: '/src/assets/images/hero_academic_campus_1797061181402.jpg',
  heroImageAlt:
    'Illustrative sample architectural view of a modern academic campus building and courtyard at morning light',
  heroImageIsSample: true,
  officialLogoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_13.13.20_0f3cc4e2.jpeg',

  phoneNumbers: OFFICIAL_PHONE_NUMBERS,

  contactLines: [
    {
      id: 'desk-1',
      label: 'Official Contact Desk 1',
      number: OFFICIAL_PHONE_NUMBERS[0],
      whatsappConfirmed: false,
    },
    {
      id: 'desk-2',
      label: 'Official Contact Desk 2',
      number: OFFICIAL_PHONE_NUMBERS[1],
      whatsappConfirmed: false,
    },
    {
      id: 'desk-3',
      label: 'Official Contact Desk 3',
      number: OFFICIAL_PHONE_NUMBERS[2],
      whatsappConfirmed: false,
    },
  ],

  googleMaps: 'https://maps.app.goo.gl/FUbFZjDi6R6ZTQkQ7',

  instagram: {
    handle: '@institute_latha_lions_',
    profileUrl:
      'https://www.instagram.com/institute_latha_lions_?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
    cleanUrl: 'https://www.instagram.com/institute_latha_lions_/',
  },

  address: {
    isConfirmed: false,
    displayText:
      'Mandamarri, Mancherial District, Telangana (Full street address to be confirmed by Institute Management).',
    landmarkNote:
      'Use the verified Google Maps location link below for exact turn-by-turn directions to the institute in Mandamarri.',
  },

  email: {
    isConfirmed: false,
    value: null,
    placeholderText: 'Official email address to be confirmed by Institute Management.',
  },

  officeHours: {
    isConfirmed: false,
    displayText: 'Office & counselling hours to be confirmed by Institute Management.',
  },

  about: {
    overview:
      'Established in 2008 in Mandamarri, LATHA INSTITUTE OF NAVODAYA & SAINIK (LIONS) is an academic coaching institution focused on preparing school students for the Jawahar Navodaya Vidyalaya Selection Test (JNVST), the All India Sainik Schools Entrance Examination (AISSEE), and the Rashtriya Military Schools Common Entrance Test (RMS CET).',
    aimStatement:
      'Our aim is to guide and encourage students through structured academic preparation, disciplined learning and consistent practice, helping them work towards their educational aspirations.',
    vision:
      'To build a calm, disciplined, and supportive learning environment where young learners develop strong academic foundations, analytical confidence, and personal integrity.',
    mission:
      'To provide structured syllabus coverage, concept clarity, regular practice assessments, and attentive academic mentorship tailored to Navodaya, Sainik School, and Rashtriya Military School entrance examinations.',
    teachingApproach: [
      'Concept-first classroom instruction designed for school-age learners building foundational skills in arithmetic, mathematics, reasoning, English, language comprehension, and general knowledge.',
      'Step-by-step practice progression moving from fundamental exercises to JNVST, AISSEE, and RMS CET examination question patterns.',
      'Regular revision cycles and guided doubt clarification to strengthen understanding without unnecessary pressure.',
      'Periodic mock practice sessions to build time awareness, reading accuracy, and examination temperament.',
    ],
    educationalValues: [
      {
        title: 'Academic Discipline',
        description:
          'Consistent study habits, punctual practice, and careful attention to fundamentals form the core of every student’s progress.',
      },
      {
        title: 'Clarity Over Memorisation',
        description:
          'Students are encouraged to understand underlying concepts in mathematics, reasoning, and language rather than relying on rote learning.',
      },
      {
        title: 'Respectful Mentorship',
        description:
          'Every learner progresses at a distinct pace; patient encouragement helps students ask questions freely and build steady self-belief.',
      },
      {
        title: 'Transparency With Parents',
        description:
          'Honest communication with families ensures parents remain informed about academic expectations and preparation routines.',
      },
    ],
    institutionalFacts: [
      {
        label: 'Year of Establishment',
        value: 'Since 2008 (as featured on official institute emblem)',
      },
      {
        label: 'Location',
        value: 'Mandamarri, Telangana (exact pin available via Google Maps)',
      },
      {
        label: 'Entrance Examinations',
        value: 'Jawahar Navodaya Vidyalaya (JNVST), Sainik Schools (AISSEE) & Rashtriya Military Schools (RMS CET)',
      },
      {
        label: 'Official Instagram',
        value: '@institute_latha_lions_',
      },
      {
        label: 'Founder / Director',
        value: 'To be confirmed by Institute Management',
      },
      {
        label: 'Academic Head / Principal',
        value: 'To be confirmed by Institute Management',
      },
    ],
  },

  whyChooseUs: [
    {
      index: '01',
      title: 'Structured Academic Preparation',
      description:
        'Organised topic-by-topic progression aligned with the core examination domains of JNVST, AISSEE, and RMS CET so students build steady mastery.',
      iconKey: 'book',
    },
    {
      index: '02',
      title: 'Focused Subject Learning',
      description:
        'Dedicated classroom attention to Arithmetic, Mathematics, Mental Ability, Intelligence, English & Language Comprehension, and General Knowledge.',
      iconKey: 'target',
    },
    {
      index: '03',
      title: 'Regular Practice',
      description:
        'Consistent worksheets, chapter exercises, and timed practice examinations that reinforce accuracy and strengthen exam familiarity.',
      iconKey: 'clipboard',
    },
    {
      index: '04',
      title: 'Student Development',
      description:
        'Encouraging analytical thinking, disciplined study routines, and calm confidence that support students both in exams and beyond.',
      iconKey: 'compass',
    },
    {
      index: '05',
      title: 'Individual Attention',
      description:
        'Supportive academic guidance focused on identifying conceptual gaps early and helping each learner strengthen weak areas.',
      iconKey: 'users',
    },
    {
      index: '06',
      title: 'Examination Guidance',
      description:
        'Practical coaching on question interpretation, OMR-style discipline, time pacing, and thoughtful revision ahead of national entrance tests.',
      iconKey: 'award',
    },
  ],

  results: {
    emptyNotice: 'Student achievements and verified results will be updated here.',
    privacyNotice:
      'In accordance with student privacy standards, no student names, photographs, or personal details are published without verified institutional records and parent/guardian consent.',
    categories: [
      {
        id: 'navodaya-achievements',
        title: 'Navodaya Achievements',
        subtitle: 'Jawahar Navodaya Vidyalaya Selection Test (JNVST)',
        statusMessage: 'Verified JNVST student achievements will be published here once confirmed by management.',
        entries: [],
      },
      {
        id: 'sainik-achievements',
        title: 'Sainik School Achievements',
        subtitle: 'All India Sainik Schools Entrance Examination (AISSEE)',
        statusMessage: 'Verified AISSEE student achievements will be published here once confirmed by management.',
        entries: [],
      },
      {
        id: 'rms-achievements',
        title: 'Rashtriya Military Schools (RMS) Achievements',
        subtitle: 'Rashtriya Military Schools Common Entrance Test (RMS CET)',
        statusMessage: 'Verified RMS CET student achievements will be published here once confirmed by management.',
        entries: [],
      },
      {
        id: 'student-success-stories',
        title: 'Student Success Stories & Milestones',
        subtitle: 'Verified Parent Reflections & Approved Photographs',
        statusMessage: 'Verified student journeys, academic milestones, and guardian-approved photographs will be added upon management review.',
        entries: [],
      },
    ],
  },

  faculty: {
    updateNotice:
      'Faculty profiles below are structured placeholders prepared for official biographies, photographs, and subject allocations supplied by Institute Management.',
    members: [
      {
        id: 'faculty-math',
        fullName: 'Faculty Profile — Mathematics & Arithmetic',
        designation: 'Designation to be updated by Management',
        subject: 'Arithmetic & Mathematics (JNVST / AISSEE / RMS)',
        introduction:
          'Official faculty name, academic credentials, and teaching introduction will be updated here once confirmed by the institute.',
        photoUrl: null,
        isPlaceholder: true,
      },
      {
        id: 'faculty-reasoning',
        fullName: 'Faculty Profile — Mental Ability & Intelligence',
        designation: 'Designation to be updated by Management',
        subject: 'Mental Ability & Logical Reasoning',
        introduction:
          'Official faculty name, academic credentials, and teaching introduction will be updated here once confirmed by the institute.',
        photoUrl: null,
        isPlaceholder: true,
      },
      {
        id: 'faculty-language',
        fullName: 'Faculty Profile — English & Language Comprehension',
        designation: 'Designation to be updated by Management',
        subject: 'English, Grammar & Reading Comprehension',
        introduction:
          'Official faculty name, academic credentials, and teaching introduction will be updated here once confirmed by the institute.',
        photoUrl: null,
        isPlaceholder: true,
      },
      {
        id: 'faculty-gk',
        fullName: 'Faculty Profile — General Knowledge & Exam Guidance',
        designation: 'Designation to be updated by Management',
        subject: 'General Knowledge & Practice Assessments',
        introduction:
          'Official faculty name, academic credentials, and teaching introduction will be updated here once confirmed by the institute.',
        photoUrl: null,
        isPlaceholder: true,
      },
    ],
  },

  gallery: {
    sampleNotice:
      'Illustrative sample images are displayed below for layout demonstration while official campus photographs from management are uploaded directly to this gallery. Visit our official Instagram profile (@institute_latha_lions_) to view live social media photos and institute updates.',
    categories: [
      'All',
      'Campus',
      'Classrooms',
      'Teaching Activities',
      'Student Activities',
      'Institute Events',
      'Achievements',
    ],
    items: [
      {
        id: 'gal-campus-exterior',
        title: 'Academic Campus Exterior',
        category: 'Campus',
        caption: 'Illustrative sample image — official Mandamarri campus exterior photograph pending from management.',
        imageUrl: '/src/assets/images/hero_academic_campus_1797061181402.jpg',
        alt: 'Illustrative sample architectural exterior view of an educational campus building',
        isSampleImage: true,
      },
      {
        id: 'gal-campus-courtyard',
        title: 'Campus Verandah & Courtyard',
        category: 'Campus',
        caption: 'Illustrative sample image — official campus grounds photograph pending from management.',
        imageUrl: '/src/assets/images/campus_courtyard_architecture_1797061182595.jpg',
        alt: 'Illustrative sample photograph of a sunlit academic courtyard and colonnade walkway',
        isSampleImage: true,
      },
      {
        id: 'gal-classroom',
        title: 'Structured Classroom Environment',
        category: 'Classrooms',
        caption: 'Illustrative sample image — official classroom photographs pending from management.',
        imageUrl: '/src/assets/images/classroom_focused_learning_1797061181438.jpg',
        alt: 'Illustrative sample view of a neat academic classroom with wooden desks and geometry chalkboard',
        isSampleImage: true,
      },
      {
        id: 'gal-teaching',
        title: 'Curriculum & Study Resources',
        category: 'Teaching Activities',
        caption: 'Illustrative sample image — official teaching activity photographs pending from management.',
        imageUrl: '/src/assets/images/library_study_books_1797061182234.jpg',
        alt: 'Illustrative sample photograph of mathematics textbooks, geometry compass, and handwritten notes on a study desk',
        isSampleImage: true,
      },
      {
        id: 'gal-student-practice',
        title: 'Practice Examination Hall',
        category: 'Student Activities',
        caption: 'Illustrative sample image — official student practice session photographs pending guardian and management approval.',
        imageUrl: '/src/assets/images/examination_hall_prep_1797061183028.jpg',
        alt: 'Illustrative sample view of a quiet practice examination hall with aligned study desks',
        isSampleImage: true,
      },
      {
        id: 'gal-events',
        title: 'Orientation & Academic Seminar Hall',
        category: 'Institute Events',
        caption: 'Illustrative sample image — official institute event photographs pending from management.',
        imageUrl: '/src/assets/images/academic_seminar_hall_1797061183671.jpg',
        alt: 'Illustrative sample interior of an academic seminar and orientation hall with podium and seating',
        isSampleImage: true,
      },
    ],
  },

  socialLinks: [
    {
      platform: 'Instagram',
      handle: '@institute_latha_lions_',
      url: 'https://www.instagram.com/institute_latha_lions_?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==',
    },
    { platform: 'Facebook', url: null },
    { platform: 'YouTube', url: null },
    { platform: 'LinkedIn', url: null },
  ],
};
