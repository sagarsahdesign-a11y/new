export interface SecurityCaseStudyMeta {
  id: string;
  slug: string;
  title: string;
  cardTitle: string;
  description: string;
  summary: string;
  category: string;
  tags: string[];
  author: string;
  type: string;
  disclosureDate: string;
  publicationDate: string;
  formattedDate: string;
  readingTime: string;
  coverImage: string;
  featured: boolean;
  draft: boolean;
}

export interface SecurityCaseStudyHeading {
  id: string;
  text: string;
}

export interface SecurityCaseStudy extends SecurityCaseStudyMeta {
  body: string;
  headings: SecurityCaseStudyHeading[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function unquote(val: string): string {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(raw: string): {
  data: Record<string, string | string[] | boolean>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: raw };
  }

  const [, yamlBlock, body] = match;
  const data: Record<string, string | string[] | boolean> = {};
  const lines = yamlBlock.split(/\r?\n/);

  let currentArrayKey: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (currentArrayKey && trimmed.startsWith("- ")) {
      const arr = (data[currentArrayKey] as string[]) ?? [];
      arr.push(unquote(trimmed.slice(2)));
      data[currentArrayKey] = arr;
      continue;
    }

    currentArrayKey = null;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();

    if (rawVal === "") {
      data[key] = [];
      currentArrayKey = key;
    } else if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      data[key] = rawVal
        .slice(1, -1)
        .split(",")
        .map((s) => unquote(s))
        .filter(Boolean);
    } else if (rawVal === "true") {
      data[key] = true;
    } else if (rawVal === "false") {
      data[key] = false;
    } else {
      data[key] = unquote(rawVal);
    }
  }

  return { data, body: body.trim() };
}

function extractHeadings(body: string): SecurityCaseStudyHeading[] {
  const headings: SecurityCaseStudyHeading[] = [];
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.+)$/);
    if (m) {
      const text = m[1].trim();
      headings.push({ id: slugifyHeading(text), text });
    }
  }
  return headings;
}

const markdownFiles = import.meta.glob("/content/security/case-studies/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const parsedStudies: SecurityCaseStudy[] = Object.entries(markdownFiles)
  .map(([filepath, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const fileSlug =
      filepath.split("/").pop()?.replace(/\.md$/i, "") ?? "case-study";

    const slug = String(data.slug || fileSlug);
    const title = String(data.title || slug);
    const cardTitle = String(data.card_title || title);
    const summary = String(data.summary || data.description || "");
    const description = String(data.description || summary);
    const disclosureDate = String(data.disclosure_date || "");
    const publicationDate = String(data.publication_date || disclosureDate);
    const readingTimeRaw = String(data.reading_time || "3 min read");
    const readingTime = readingTimeRaw.includes("read")
      ? readingTimeRaw
      : `${readingTimeRaw} read`;

    return {
      id: String(data.id || "CASE"),
      slug,
      title,
      cardTitle,
      description,
      summary,
      category: String(data.category || "INCIDENT ANALYSIS").toUpperCase(),
      tags: Array.isArray(data.tags) ? data.tags : [],
      author: String(data.author || "Sagar Sah"),
      type: String(data.type || "Independent incident analysis"),
      disclosureDate,
      publicationDate,
      formattedDate: formatDisplayDate(disclosureDate),
      readingTime,
      coverImage: String(
        data.cover_image || `/images/security/case-studies/${slug}.webp`
      ),
      featured: Boolean(data.featured),
      draft: Boolean(data.draft),
      body,
      headings: extractHeadings(body),
    };
  })
  .filter((study) => !study.draft)
  .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate));

export const securityCaseStudies: SecurityCaseStudy[] = parsedStudies;

export function getSecurityCaseStudyBySlug(
  slug: string
): SecurityCaseStudy | undefined {
  return securityCaseStudies.find((s) => s.slug === slug);
}
