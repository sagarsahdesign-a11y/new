import { useEffect } from 'react';

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const SITE_URL = 'https://sagar-sah.com.np';
const DEFAULT_OG_IMAGE = `${SITE_URL}/gallery/sagar-about-portrait.jpg`;

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data?: Record<string, unknown> | Array<Record<string, unknown>>) {
  const id = 'sagar-page-jsonld';
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.id = id;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function usePageSeo({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  jsonLd,
}: PageSeoConfig) {
  useEffect(() => {
    const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
    const absoluteImage = ogImage.startsWith('http')
      ? ogImage
      : `${SITE_URL}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

    document.title = title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', description);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'Sagar Shah');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', absoluteImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    upsertJsonLd(jsonLd);
  }, [title, description, canonicalPath, ogType, ogImage, jsonLd]);
}

export const PERSON_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Sagar Shah',
  alternateName: 'Sagar Kumar Sah',
  jobTitle: 'Product Designer',
  description:
    'Product Designer and UI/UX Designer from Nepal based in Bengaluru, India, designing web and mobile experiences across fintech, wellness, and AI.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/gallery/sagar-about-portrait.jpg`,
  email: 'mailto:sagar.sah.design@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Godavari Institute of Engineering & Technology (GIET)',
  },
  knowsAbout: [
    'Product Design',
    'UI/UX Design',
    'Mobile App Design',
    'Web & SaaS Design',
    'UX Research & Strategy',
    'Design Systems',
    'Interaction & Prototyping',
    'Cybersecurity',
  ],
  sameAs: [
    'https://www.linkedin.com/in/sagar-kumar-sah/',
    'https://github.com/sagarsahdesign-a11y',
    'https://www.behance.net/sagarsahdesign',
  ],
};

export const WEBSITE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Sagar Shah — Product Designer & UI/UX Designer',
  description:
    "Explore Sagar Shah's product design portfolio featuring mobile apps, web experiences, design systems, fintech projects and AI-powered products.",
  author: {
    '@id': `${SITE_URL}/#person`,
  },
};
