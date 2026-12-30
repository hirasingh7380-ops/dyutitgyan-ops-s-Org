import academyHeroBanner from '../assets/images/academy_hero_banner.jpg';
import courseNavodayaThumb from '../assets/images/course_navodaya_thumb.jpg';
import courseKidsThumb from '../assets/images/course_kids_thumb.jpg';
import courseStoryThumb from '../assets/images/course_story_thumb.jpg';
import courseEnglishThumb from '../assets/images/course_english_thumb.jpg';
import courseComputerThumb from '../assets/images/course_computer_thumb.jpg';

export type CategorySlug =
  | 'navodaya'
  | 'kids'
  | 'story'
  | 'english'
  | 'computer'
  | 'donation';

export type CourseCategoryDb =
  | 'Navodaya'
  | 'Kids Class'
  | 'Story'
  | 'English Speaking Course'
  | 'Computer Course'
  | 'Donation';

export type ThumbnailKey =
  | 'hero'
  | 'navodaya'
  | 'kids'
  | 'story'
  | 'english'
  | 'computer';

export type LessonType = 'video' | 'pdf' | 'game' | 'quiz';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  dbValue: CourseCategoryDb;
  tagline: string;
  accentBg: string;
  accentText: string;
  ringColor: string;
  thumbnailKey: ThumbnailKey;
}

export interface CourseItem {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategoryDb;
  description: string;
  priceInr: number;
  originalPriceInr: number;
  rating: number;
  studentsCount: number;
  durationHours: number;
  lessonsCount: number;
  thumbnailKey?: string;
  thumbnailUrl?: string;
  isFeatured: boolean;
  isKidsGame?: boolean;
  createdBy?: string;
}

export interface LessonItem {
  id: string;
  courseId: string;
  title: string;
  type: LessonType;
  contentUrl?: string;
  durationMinutes: number;
  orderIndex: number;
  isFreePreview: boolean;
}

export interface EnrollmentItem {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  courseCategory: string;
  courseInstructor: string;
  courseThumbnailKey?: string;
  courseDurationHours: number;
  courseLessonsCount: number;
  pricePaidInr: number;
  status: 'active' | 'completed';
  completedLessonIds: string[];
}

export interface DonationItem {
  id: string;
  userId: string;
  donorName: string;
  amountInr: number;
  note?: string;
  status: 'pledged' | 'completed';
  createdAtMs?: number;
}

export interface CourseReviewItem {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAtMs?: number;
}

export const THUMBNAIL_MAP: Record<string, string> = {
  hero: academyHeroBanner,
  navodaya: courseNavodayaThumb,
  kids: courseKidsThumb,
  story: courseStoryThumb,
  english: courseEnglishThumb,
  computer: courseComputerThumb,
};

export const HERO_BANNER_IMAGE = academyHeroBanner;

export function resolveCourseThumbnail(course: Pick<CourseItem, 'thumbnailKey' | 'thumbnailUrl' | 'category'>): string {
  if (course.thumbnailUrl && /^https?:\/\//i.test(course.thumbnailUrl)) {
    return course.thumbnailUrl;
  }
  if (course.thumbnailKey && THUMBNAIL_MAP[course.thumbnailKey]) {
    return THUMBNAIL_MAP[course.thumbnailKey];
  }
  const byCat = ACADEMY_CATEGORIES.find((c) => c.dbValue === course.category);
  return byCat ? THUMBNAIL_MAP[byCat.thumbnailKey] : academyHeroBanner;
}

export const ACADEMY_CATEGORIES: CategoryMeta[] = [
  {
    slug: 'navodaya',
    name: 'Navodaya',
    shortName: 'JNV',
    dbValue: 'Navodaya',
    tagline: 'JNVST selection prep',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    ringColor: 'ring-indigo-200',
    thumbnailKey: 'navodaya',
  },
  {
    slug: 'kids',
    name: 'Kids Class',
    shortName: 'KIDS',
    dbValue: 'Kids Class',
    tagline: 'Foundation learning & games',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    ringColor: 'ring-amber-200',
    thumbnailKey: 'kids',
  },
  {
    slug: 'story',
    name: 'Story',
    shortName: 'STORY',
    dbValue: 'Story',
    tagline: 'Moral & fun stories',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    ringColor: 'ring-rose-200',
    thumbnailKey: 'story',
  },
  {
    slug: 'english',
    name: 'English Speaking',
    shortName: 'ENG',
    dbValue: 'English Speaking Course',
    tagline: 'Fluency & confidence',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    ringColor: 'ring-sky-200',
    thumbnailKey: 'english',
  },
  {
    slug: 'computer',
    name: 'Computer Course',
    shortName: 'COMP',
    dbValue: 'Computer Course',
    tagline: 'Basic to advanced',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    ringColor: 'ring-emerald-200',
    thumbnailKey: 'computer',
  },
  {
    slug: 'donation',
    name: 'Donation',
    shortName: 'DONATE',
    dbValue: 'Donation',
    tagline: 'Support our mission',
    accentBg: 'bg-purple-50',
    accentText: 'text-purple-700',
    ringColor: 'ring-purple-200',
    thumbnailKey: 'hero',
  },
];

export const COURSE_CATEGORY_OPTIONS: CourseCategoryDb[] = [
  'Navodaya',
  'Kids Class',
  'Story',
  'English Speaking Course',
  'Computer Course',
];

export const SEED_COURSES: CourseItem[] = [
  {
    id: 'kids-interactive-game-pack',
    title: 'Kids Learning Game Pack — Hindi, English, Math & Drawing',
    instructor: 'Dyudit Shikshika Team',
    category: 'Kids Class',
    description:
      'Play our complete voice-guided kids learning game right inside the app! Includes Hindi Swar/Vyanjan clickable picture scenes, English A–Z phonics & word builder, Math counting 1–50, tables, addition, balloon pop, and creative drawing canvas.',
    priceInr: 0,
    originalPriceInr: 499,
    rating: 4.9,
    studentsCount: 4820,
    durationHours: 12,
    lessonsCount: 4,
    thumbnailKey: 'kids',
    isFeatured: true,
    isKidsGame: true,
  },
  {
    id: 'navodaya-jnvst-complete-batch',
    title: 'Navodaya Vidyalaya (JNVST) Complete Selection Batch',
    instructor: 'Hira Singh',
    category: 'Navodaya',
    description:
      'Full structured preparation for Class 6 Jawahar Navodaya Vidyalaya Selection Test. Covers Mental Ability, Arithmetic, and Hindi/English Language Passage with practice sets and mock tests.',
    priceInr: 499,
    originalPriceInr: 1999,
    rating: 4.8,
    studentsCount: 3140,
    durationHours: 48,
    lessonsCount: 5,
    thumbnailKey: 'navodaya',
    isFeatured: true,
  },
  {
    id: 'english-speaking-fluency-90',
    title: 'Spoken English Fluency — Zero to Confident in 90 Days',
    instructor: 'Ananya Verma',
    category: 'English Speaking Course',
    description:
      'Learn everyday conversation, sentence framing, pronunciation practice, and office/school dialogue step by step in simple Hindi-to-English explanations.',
    priceInr: 299,
    originalPriceInr: 1299,
    rating: 4.8,
    studentsCount: 2650,
    durationHours: 24,
    lessonsCount: 4,
    thumbnailKey: 'english',
    isFeatured: true,
  },
  {
    id: 'computer-foundation-adca',
    title: 'Basic Computer & MS Office Mastery Course',
    instructor: 'Rohit Sharma',
    category: 'Computer Course',
    description:
      'Master computer fundamentals, typing speed, MS Word, Excel formulas, PowerPoint presentations, and safe internet skills from beginner to job-ready level.',
    priceInr: 399,
    originalPriceInr: 1499,
    rating: 4.7,
    studentsCount: 1890,
    durationHours: 32,
    lessonsCount: 4,
    thumbnailKey: 'computer',
    isFeatured: true,
  },
  {
    id: 'moral-stories-kids-hindi',
    title: 'Panchatantra & Moral Stories Collection (Audio + Reading)',
    instructor: 'Dyudit Storytellers',
    category: 'Story',
    description:
      'A heartwarming library of inspiring Hindi and bilingual moral stories crafted to build honesty, curiosity, kindness, and strong reading habits for young learners.',
    priceInr: 99,
    originalPriceInr: 399,
    rating: 4.9,
    studentsCount: 1520,
    durationHours: 10,
    lessonsCount: 3,
    thumbnailKey: 'story',
    isFeatured: false,
  },
];

export const SEED_LESSONS: Record<string, Omit<LessonItem, 'courseId'>[]> = {
  'kids-interactive-game-pack': [
    {
      id: 'lesson-hindi-game',
      title: 'Hindi Interactive Game — Swar, Vyanjan & Picture Sound',
      type: 'game',
      durationMinutes: 25,
      orderIndex: 1,
      isFreePreview: true,
    },
    {
      id: 'lesson-english-game',
      title: 'English Interactive Game — A–Z Phonics & Word Builder',
      type: 'game',
      durationMinutes: 25,
      orderIndex: 2,
      isFreePreview: true,
    },
    {
      id: 'lesson-math-game',
      title: 'Math Game — Counting 1–50, Addition & Tables',
      type: 'game',
      durationMinutes: 30,
      orderIndex: 3,
      isFreePreview: true,
    },
    {
      id: 'lesson-drawing-game',
      title: 'Creative Drawing & Colouring Canvas',
      type: 'game',
      durationMinutes: 20,
      orderIndex: 4,
      isFreePreview: true,
    },
  ],
  'navodaya-jnvst-complete-batch': [
    {
      id: 'jnv-mental-1',
      title: 'Odd-Man-Out & Figure Matching Fundamentals',
      type: 'video',
      contentUrl: 'https://www.youtube.com/results?search_query=navodaya+mental+ability+class+6',
      durationMinutes: 38,
      orderIndex: 1,
      isFreePreview: true,
    },
    {
      id: 'jnv-mental-2',
      title: 'Mirror Image & Paper Folding Practice Set',
      type: 'pdf',
      durationMinutes: 25,
      orderIndex: 2,
      isFreePreview: false,
    },
    {
      id: 'jnv-math-1',
      title: 'Number System, LCM & HCF Quick Tricks',
      type: 'video',
      durationMinutes: 45,
      orderIndex: 3,
      isFreePreview: true,
    },
    {
      id: 'jnv-math-2',
      title: 'Interactive Math Tables & Addition Warm-Up',
      type: 'game',
      durationMinutes: 15,
      orderIndex: 4,
      isFreePreview: false,
    },
    {
      id: 'jnv-quiz-1',
      title: 'Full Mock Test 01 — 80 Questions Pattern',
      type: 'quiz',
      durationMinutes: 120,
      orderIndex: 5,
      isFreePreview: false,
    },
  ],
  'english-speaking-fluency-90': [
    {
      id: 'eng-day-1',
      title: 'Self-Introduction & Everyday Greetings',
      type: 'video',
      durationMinutes: 22,
      orderIndex: 1,
      isFreePreview: true,
    },
    {
      id: 'eng-day-2',
      title: 'Tenses Made Simple — Present, Past & Future',
      type: 'video',
      durationMinutes: 35,
      orderIndex: 2,
      isFreePreview: false,
    },
    {
      id: 'eng-day-3',
      title: 'Vocabulary Builder Game (A–Z Picture Voice)',
      type: 'game',
      durationMinutes: 18,
      orderIndex: 3,
      isFreePreview: true,
    },
    {
      id: 'eng-day-4',
      title: '50 Daily Use Conversation Phrases Sheet',
      type: 'pdf',
      durationMinutes: 15,
      orderIndex: 4,
      isFreePreview: false,
    },
  ],
  'computer-foundation-adca': [
    {
      id: 'comp-intro-1',
      title: 'Computer Hardware, Software & OS Basics',
      type: 'video',
      durationMinutes: 28,
      orderIndex: 1,
      isFreePreview: true,
    },
    {
      id: 'comp-word-2',
      title: 'MS Word Formatting & Resume Building',
      type: 'video',
      durationMinutes: 40,
      orderIndex: 2,
      isFreePreview: false,
    },
    {
      id: 'comp-excel-3',
      title: 'MS Excel Formulas, Charts & Attendance Sheets',
      type: 'video',
      durationMinutes: 45,
      orderIndex: 3,
      isFreePreview: false,
    },
    {
      id: 'comp-quiz-4',
      title: 'Shortcut Keys & Cyber Safety Practice Quiz',
      type: 'quiz',
      durationMinutes: 20,
      orderIndex: 4,
      isFreePreview: false,
    },
  ],
  'moral-stories-kids-hindi': [
    {
      id: 'story-1',
      title: 'The Clever Rabbit and the Lion (Chatur Khargosh)',
      type: 'video',
      durationMinutes: 12,
      orderIndex: 1,
      isFreePreview: true,
    },
    {
      id: 'story-2',
      title: 'Honesty Is the Best Policy — Illustrated Notes',
      type: 'pdf',
      durationMinutes: 10,
      orderIndex: 2,
      isFreePreview: true,
    },
    {
      id: 'story-3',
      title: 'The Ant and the Dove — Kindness Quiz',
      type: 'quiz',
      durationMinutes: 8,
      orderIndex: 3,
      isFreePreview: false,
    },
  ],
};

export function formatInr(amount: number): string {
  if (amount <= 0) return 'Free';
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(price: number, original: number): number {
  if (original <= 0 || price >= original) return 0;
  return Math.round(((original - price) / original) * 100);
}
