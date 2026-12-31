import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://sagar-sah.com.np';
const DEFAULT_IMAGE = `${SITE_URL}/gallery/sagar-about-portrait.jpg`;
const TODAY = new Date().toISOString().slice(0, 10);

const distDir = path.resolve('dist');
const publicDir = path.resolve('public');
const mdDir = path.resolve('content/security/case-studies');

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    val = val.replace(/^["']|["']$/g, '');
    data[key] = val;
  }
  return data;
}

const personGraph = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Sagar Shah',
  alternateName: 'Sagar Kumar Sah',
  jobTitle: 'Product Designer',
  description:
    'Product Designer and UI/UX Designer from Nepal based in Bengaluru, India, building web and mobile experiences across fintech, wellness and AI.',
  url: `${SITE_URL}/`,
  image: DEFAULT_IMAGE,
  email: 'mailto:sagar.sah.design@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/in/sagar-kumar-sah/',
    'https://github.com/sagarsahdesign-a11y',
    'https://www.behance.net/sagarsahdesign',
  ],
};

const routes = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'Sagar Shah | Product Designer & UI/UX Designer',
    description:
      "Explore Sagar Shah's product design portfolio featuring mobile apps, web experiences, design systems, fintech projects and AI-powered products.",
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
  },
  {
    path: '/about',
    priority: '0.9',
    changefreq: 'monthly',
    title: 'About Sagar Shah | Product Designer',
    description:
      'Learn about Sagar Shah (Sagar Kumar Sah), a Product Designer from Nepal pursuing B.Tech in Cyber Security in India — his design journey, travel photography, and work.',
    ogType: 'profile',
    ogImage: DEFAULT_IMAGE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/about#profile`,
      url: `${SITE_URL}/about`,
      name: 'About Sagar Shah | Product Designer',
      mainEntity: personGraph,
    },
  },
  {
    path: '/work/zumlo',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Zumlo 2.0 – Wellness App Design | Sagar Shah',
    description:
      'A calmer way to check in with yourself: mood, stress and daily activity in one app. Client UI/UX case study by Sagar Shah.',
    ogType: 'article',
    ogImage: `${SITE_URL}/work/zumlo/hero/zumlo-cover-2880x1370.png`,
  },
  {
    path: '/work/zentrade',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'ZenTrade – Fintech UX Case Study | Sagar Shah',
    description:
      'Simplifying stock trading for Indian investors: live index data, clean charts, and one-tap actions. Independent UX case study by Sagar Shah.',
    ogType: 'article',
    ogImage: `${SITE_URL}/work/zentrade/hero/cover.webp`,
  },
  {
    path: '/work/mountainbrew',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'Mountain Brew – Cafe Mobile App Case Study | Sagar Shah',
    description:
      'Streamlining mobile coffee ordering and pickup through an intuitive iOS & Android app experience designed by Sagar Shah.',
    ogType: 'article',
    ogImage: DEFAULT_IMAGE,
  },
  {
    path: '/work/airx',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'AirX – Airline Website Design Case Study | Sagar Shah',
    description:
      'Redesigning flight booking and seat selection flows for clarity and speed. Web UI/UX case study by Sagar Shah.',
    ogType: 'article',
    ogImage: DEFAULT_IMAGE,
  },
  {
    path: '/work/activepulse',
    priority: '0.7',
    changefreq: 'monthly',
    title: 'ActivePulse – Fitness Tracking App Case Study | Sagar Shah',
    description:
      'Making daily fitness and recovery tracking clearer through structured mobile UI and design systems by Sagar Shah.',
    ogType: 'article',
    ogImage: DEFAULT_IMAGE,
  },
  {
    path: '/security',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Sagar Shah | Cybersecurity & Detection Engineering',
    description:
      'Cybersecurity analyst and detection engineering portfolio by Sagar Shah featuring Wazuh SIEM validation, Exploit2Detect, ShieldUX, and real-world incident analysis.',
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
  },
  {
    path: '/security/exploit2detect',
    priority: '0.8',
    changefreq: 'monthly',
    title: 'Exploit2Detect – Detection Engineering Case Study | Sagar Shah',
    description:
      'Controlled attack replay and Wazuh SIEM detection validation project by Sagar Shah.',
    ogType: 'article',
    ogImage: DEFAULT_IMAGE,
  },
  {
    path: '/security/case-studies',
    priority: '0.8',
    changefreq: 'weekly',
    title: 'Real-World Incident Analysis | Sagar Shah',
    description:
      'Independent cybersecurity incident analyses and defensive monitoring case studies by Sagar Shah.',
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
  },
];

// Dynamically discover all published Markdown security case studies
if (fs.existsSync(mdDir)) {
  const mdFiles = fs
    .readdirSync(mdDir)
    .filter((f) => f.endsWith('.md'))
    .sort();
  for (const file of mdFiles) {
    const raw = fs.readFileSync(path.join(mdDir, file), 'utf8');
    const fm = parseFrontmatter(raw);
    if (fm.draft === 'true') continue;
    const slug = fm.slug || file.replace(/\.md$/, '');
    const title = fm.cardTitle || fm.title || slug;
    routes.push({
      path: `/security/case-studies/${slug}`,
      priority: '0.8',
      changefreq: 'monthly',
      title: `${title} | Sagar Shah`,
      description:
        fm.description ||
        'Independent cybersecurity incident analysis by Sagar Shah.',
      ogType: 'article',
      ogImage: fm.coverImage
        ? `${SITE_URL}${fm.coverImage.startsWith('/') ? fm.coverImage : `/${fm.coverImage}`}`
        : DEFAULT_IMAGE,
    });
  }
}

// 1. Write sitemap.xml to both public/ and dist/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
}

// 2. Generate route-specific HTML files in dist/<route>/index.html with unique metadata + <noscript> fallback
const baseHtmlPath = path.join(distDir, 'index.html');
if (fs.existsSync(baseHtmlPath)) {
  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

  const escapeHtml = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  for (const r of routes) {
    if (r.path === '/') continue;
    const canonical = `${SITE_URL}${r.path}`;
    const safeTitle = escapeHtml(r.title);
    const safeDesc = escapeHtml(r.description);
    const safeImg = escapeHtml(r.ogImage || DEFAULT_IMAGE);

    let html = baseHtml
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/>/,
        `<link rel="canonical" href="${canonical}" />`
      )
      .replace(
        /<meta property="og:type" content="[^"]*"\s*\/>/,
        `<meta property="og:type" content="${r.ogType}" />`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"\s*\/>/,
        `<meta property="og:url" content="${canonical}" />`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/>/,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${safeDesc}" />`
      )
      .replace(
        /<meta property="og:image" content="[^"]*"\s*\/>/,
        `<meta property="og:image" content="${safeImg}" />`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/>/,
        `<meta name="twitter:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/>/,
        `<meta name="twitter:description" content="${safeDesc}" />`
      )
      .replace(
        /<meta name="twitter:image" content="[^"]*"\s*\/>/,
        `<meta name="twitter:image" content="${safeImg}" />`
      );

    if (r.jsonLd) {
      html = html.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        `<script type="application/ld+json">${JSON.stringify(r.jsonLd)}</script>`
      );
    }

    const noscriptBlock = `<noscript><main><h1>${safeTitle}</h1><p>${safeDesc}</p><nav><a href="/">Portfolio</a> | <a href="/about">About Sagar Shah</a> | <a href="/work/zumlo">Zumlo 2.0</a> | <a href="/work/zentrade">ZenTrade</a> | <a href="/security">Cyber Security</a></nav></main></noscript>`;
    html = html.replace('</body>', `${noscriptBlock}\n  </body>`);

    const targetDir = path.join(distDir, r.path.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }
}

console.log(`Generated sitemap.xml (${routes.length} routes) and route HTML files in dist/.`);
