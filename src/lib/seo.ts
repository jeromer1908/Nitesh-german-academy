import { COURSES, FAQS } from '@/lib/content';

export const SITE_URL = 'https://niteshsaxena-german.com';
export const SITE_NAME = 'Nitesh Saxena — German Language Trainer';
export const PHONE = '+91-9211038916';

/** Extra structured data injected at build time (see scripts/prerender.mjs). */
export function buildJsonLd() {
  const org = { '@id': `${SITE_URL}/#organization` };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en',
    publisher: org,
  };

  const courses = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Online German Courses A1 to B2',
    itemListElement: COURSES.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Course',
        name: `Online ${c.title}`,
        description: c.description,
        provider: { '@type': 'EducationalOrganization', name: SITE_NAME, url: `${SITE_URL}/` },
        educationalLevel: c.label,
        inLanguage: 'en',
        courseMode: 'online',
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          courseWorkload: c.duration,
        },
        offers: {
          '@type': 'Offer',
          category: 'Paid',
          price: c.fee.replace(/[^\d]/g, ''),
          priceCurrency: 'INR',
          url: `${SITE_URL}/#courses`,
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return [website, courses, faq];
}
