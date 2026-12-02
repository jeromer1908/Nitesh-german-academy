import ceoImage from '@/assets/ceo.jpeg';

export const HERO_IMAGES = [
  'https://images.pexels.com/photos/19340933/pexels-photo-19340933.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/6550408/pexels-photo-6550408.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/36292200/pexels-photo-36292200.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

export const HERO_IMAGE_ALTS = [
  'Cinematic view of the Brandenburg Gate in Berlin, Germany',
  'Modern German language learning desk with books, notebook and laptop',
  'Young professional building a career in a modern German city',
];

export type HeroSlide = {
  badge: string;
  h1: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  imageIndex: number;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    badge: 'ONLINE DEUTSCH',
    h1: 'Learn German Online With Confidence',
    text: 'Build practical German language skills from A1 to B2 with structured online training focused on speaking, communication, exams, study, and career opportunities.',
    ctaLabel: 'Start Learning German',
    ctaHref: '#courses',
    secondaryLabel: 'Free demo',
    secondaryHref: 'https://wa.me/919211038916?text=Hello%20Nitesh%2C%20I%20am%20interested%20in%20your%20online%20German%20language%20classes.%20I%20would%20like%20to%20know%20more%20about%20the%20courses%20and%20upcoming%20batches.',
    imageIndex: 0,
  },
  {
    badge: 'A1 — B2 GERMAN TRAINING',
    h1: 'From Your First German Word to Confident Conversation',
    text: 'Learn grammar, vocabulary, pronunciation, listening, and speaking through practical online lessons designed to help you use German in real situations.',
    ctaLabel: 'Explore Courses',
    ctaHref: '#courses',
    secondaryLabel: 'Free demo',
    secondaryHref: 'https://wa.me/919211038916?text=Hello%20Nitesh%2C%20I%20am%20interested%20in%20your%20online%20German%20language%20classes.%20I%20would%20like%20to%20know%20more%20about%20the%20courses%20and%20upcoming%20batches.',
    imageIndex: 1,
  },
  {
    badge: 'GERMAN FOR YOUR FUTURE',
    h1: 'Learn German for Study, Work & Career',
    text: 'Prepare yourself for opportunities in Germany and other German-speaking environments with focused language training and exam-oriented preparation.',
    ctaLabel: 'Enquire Now',
    ctaHref: '#contact',
    secondaryLabel: 'Free demo',
    secondaryHref: 'https://wa.me/919211038916?text=Hello%20Nitesh%2C%20I%20am%20interested%20in%20your%20online%20German%20language%20classes.%20I%20would%20like%20to%20know%20more%20about%20the%20courses%20and%20upcoming%20batches.',
    imageIndex: 2,
  },
];

export const ABOUT_IMAGE = ceoImage;
export const ABOUT_IMAGE_ALT =
  'Professional German language trainer portrait in a teaching environment';

export type Course = {
  level: string;
  label: string;
  title: string;
  description: string;
  fee: string;
  duration: string;
  accent: 'gold' | 'red' | 'neutral' | 'gold-red';
  ctaLabel: string;
  ctaMessage: string;
};

export const COURSES: Course[] = [
  {
    level: 'A1',
    label: 'BEGINNER',
    title: 'German A1',
    description:
      'Build a strong foundation with essential vocabulary, basic grammar, introductions, everyday expressions, and simple conversations.',
    fee: '₹10,000',
    duration: '30 Days',
    accent: 'gold',
    ctaLabel: 'Enquire About A1',
    ctaMessage:
      'Hello Nitesh, I am interested in the German A1 course. Please share the course and batch details.',
  },
  {
    level: 'A2',
    label: 'ELEMENTARY',
    title: 'German A2',
    description:
      'Improve your vocabulary, grammar, listening, and speaking skills for everyday German communication.',
    fee: '₹12,000',
    duration: '30 Days',
    accent: 'red',
    ctaLabel: 'Enquire About A2',
    ctaMessage:
      'Hello Nitesh, I am interested in the German A2 course. Please share the course and batch details.',
  },
  {
    level: 'B1',
    label: 'INTERMEDIATE',
    title: 'German B1',
    description:
      'Develop stronger communication skills and become more confident handling longer conversations and real-world situations.',
    fee: '₹15,000',
    duration: '2 Months',
    accent: 'neutral',
    ctaLabel: 'Enquire About B1',
    ctaMessage:
      'Hello Nitesh, I am interested in the German B1 course. Please share the course and batch details.',
  },
  {
    level: 'B2',
    label: 'UPPER INTERMEDIATE',
    title: 'German B2',
    description:
      'Strengthen fluency and communication skills for academic, professional, and everyday German situations.',
    fee: '₹17,000',
    duration: '2 month Exam Preparation Included',
    accent: 'gold-red',
    ctaLabel: 'Enquire About B2',
    ctaMessage:
      'Hello Nitesh, I am interested in the German B2 course. Please share the course and batch details.',
  },
];

export const FAQS = [
  {
    q: 'Are the German classes completely online?',
    a: 'Yes. All German language classes are conducted 100% online. You can join from anywhere with an internet connection — no classroom commute required.',
  },
  {
    q: 'Can I learn German online from A1 level?',
    a: 'Absolutely. The A1 course is designed for complete beginners with no previous German knowledge. You will start with essential vocabulary, basic grammar, and simple conversations.',
  },
  {
    q: 'Do online classes include speaking practice?',
    a: 'Yes. Speaking practice is a core part of every level. You will build confidence through guided conversations and practical German exercises during live online sessions.',
  },
  {
    q: 'Which German levels are available?',
    a: 'Training is available from A1 (Beginner) through A2 (Elementary), B1 (Intermediate), and B2 (Upper Intermediate). Each level follows a structured learning path.',
  },
  {
    q: 'Do you provide German exam preparation?',
    a: 'Yes. Exam-oriented preparation is included, with a focus on Goethe and TELC-style tasks covering speaking, listening, reading, writing, grammar, and vocabulary.',
  },
  {
    q: 'How do I choose the right German course?',
    a: 'If you are new to German, start with A1. If you already have some knowledge, message on WhatsApp to discuss your current level and goals — the right course will be recommended for you.',
  },
  {
    q: 'How can I enquire about the next batch?',
    a: 'Simply message on WhatsApp at 9211038916. You will receive details about upcoming batches, course fees, and schedules directly.',
  },
];
