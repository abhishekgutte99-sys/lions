export interface CourseProgram {
  id: 'navodaya' | 'sainik' | 'rms';
  code: string;
  categoryLabel: string;
  shortTitle: string;
  title: string;
  description: string;
  detailedOverview: string;
  subjects: string[];
  suitableClassLevel: string;
  scheduleAndFeesNote: string;
  imageUrl: string;
  imageAlt: string;
  isSampleImage: boolean;
  preparationPillars: string[];
}

export const COURSES: CourseProgram[] = [
  {
    id: 'navodaya',
    code: 'PROGRAM A',
    categoryLabel: 'Navodaya Preparation · JNVST',
    shortTitle: 'Navodaya Preparation (JNVST)',
    title: 'Jawahar Navodaya Vidyalaya Selection Test Preparation',
    description:
      'Focused preparation for students aspiring to secure admission to Jawahar Navodaya Vidyalaya.',
    detailedOverview:
      'Designed around structured concept building, reasoning clarity, and steady practice across the key subject areas of the Jawahar Navodaya Vidyalaya Selection Test. Students work systematically through foundational concepts and regular practice papers.',
    subjects: [
      'Mental Ability',
      'Arithmetic',
      'Language',
      'Logical Reasoning',
      'Practice Tests',
      'Exam Preparation',
    ],
    suitableClassLevel: 'Suitable class level to be confirmed by Institute Management',
    scheduleAndFeesNote:
      'Batch timings, programme duration, eligibility criteria, and fee structure are shared directly during official admission counselling.',
    imageUrl: '/src/assets/images/classroom_focused_learning_1797061181438.jpg',
    imageAlt:
      'Illustrative sample classroom setup with geometry diagrams and neat student desks for Navodaya preparation',
    isSampleImage: true,
    preparationPillars: [
      'Step-by-step arithmetic fundamentals and numerical problem solving',
      'Visual and pattern-based mental ability and logical reasoning drills',
      'Reading comprehension and language accuracy exercises',
      'Periodic mock practice assessments with guided review',
    ],
  },
  {
    id: 'sainik',
    code: 'PROGRAM B',
    categoryLabel: 'Sainik School Preparation · AISSEE',
    shortTitle: 'Sainik School Preparation (AISSEE)',
    title: 'All India Sainik Schools Entrance Examination Preparation',
    description:
      'Structured academic coaching and disciplined practice for students preparing for the All India Sainik Schools Entrance Examination.',
    detailedOverview:
      'Built to strengthen mathematical problem solving, intelligence reasoning, language skills, and general awareness in a disciplined academic framework suited to Sainik School aspirants.',
    subjects: [
      'Mathematics',
      'Intelligence',
      'Language',
      'General Knowledge',
      'Practice Examinations',
      'Exam Preparation',
    ],
    suitableClassLevel: 'Suitable class level to be confirmed by Institute Management',
    scheduleAndFeesNote:
      'Batch timings, programme duration, eligibility criteria, and fee structure are shared directly during official admission counselling.',
    imageUrl: '/src/assets/images/library_study_books_1797061182234.jpg',
    imageAlt:
      'Illustrative sample study desk with mathematics textbooks, compass, and structured notebooks for Sainik School preparation',
    isSampleImage: true,
    preparationPillars: [
      'Comprehensive mathematics foundation and structured word-problem practice',
      'Verbal and non-verbal intelligence exercises for analytical speed',
      'Grammar, vocabulary, and comprehension strengthening',
      'Curated general knowledge study and full-length practice examinations',
    ],
  },
  {
    id: 'rms',
    code: 'PROGRAM C',
    categoryLabel: 'RMS Preparation · RMS CET',
    shortTitle: 'Rashtriya Military Schools Preparation (RMS CET)',
    title: 'Rashtriya Military Schools Common Entrance Test Preparation',
    description:
      'Dedicated academic coaching and disciplined exam preparation for students aspiring to join Rashtriya Military Schools (RMS).',
    detailedOverview:
      'Structured coaching focused on the core written examination areas of the Rashtriya Military Schools Common Entrance Test (RMS CET), combining conceptual clarity, regular OMR-style practice papers, and disciplined study habits.',
    subjects: [
      'Mathematics',
      'Intelligence & Reasoning',
      'English Language',
      'General Knowledge',
      'Practice Examinations',
      'Exam & Interview Readiness',
    ],
    suitableClassLevel: 'Suitable class level to be confirmed by Institute Management',
    scheduleAndFeesNote:
      'Batch timings, programme duration, eligibility criteria, and fee structure are shared directly during official admission counselling.',
    imageUrl: '/src/assets/images/examination_hall_prep_1797061183028.jpg',
    imageAlt:
      'Illustrative sample practice examination hall with aligned individual desks for Rashtriya Military Schools preparation',
    isSampleImage: true,
    preparationPillars: [
      'Core mathematics accuracy and structured problem-solving exercises',
      'English grammar, comprehension, and usage practice for qualifying standards',
      'Intelligence test reasoning patterns and timed question drills',
      'General knowledge preparation and periodic full-syllabus mock papers',
    ],
  },
];
