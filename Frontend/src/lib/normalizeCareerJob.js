import { CAREER_BASE_PATH, careerJobHref } from "@/constants/careerRoutes";
import { extractPageHeadFields } from "./pageHeadFields";
import { flattenStrapiComponent, unwrapRepeatableComponents } from "./strapiDocument";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function pickBoolean(obj, keys) {
  if (!obj || typeof obj !== "object") return false;
  for (const key of keys) {
    const v = obj[key];
    if (typeof v === "boolean") return v;
  }
  return false;
}

/**
 * @param {unknown} raw
 * @returns {string[]}
 */
function normalizeTextLines(raw) {
  if (typeof raw === "string" && raw.trim()) {
    return [raw.trim()];
  }

  return unwrapRepeatableComponents(raw)
    .map((row) => {
      const m = flattenStrapiComponent(row) || row;
      return pickText(m, ["text", "Text"]);
    })
    .filter(Boolean);
}

/**
 * @param {unknown} raw
 * @returns {{ title: string, lines: string[] }[]}
 */
function normalizeDetailSections(raw) {
  const sections = unwrapRepeatableComponents(raw)
    .map((row) => {
      const m = flattenStrapiComponent(row) || row;
      if (!m || typeof m !== "object") return null;

      const title = pickText(m, [
        "sectionTitle",
        "SectionTitle",
        "title",
        "Title",
      ]);
      const lines = normalizeTextLines(
        m.lines ?? m.Lines ?? m.text ?? m.Text ?? m.items ?? m.Items,
      );

      if (!title && !lines.length) return null;
      return { title: title || "", lines };
    })
    .filter(Boolean);

  if (sections.length) return sections;

  return [];
}

/**
 * Legacy jobs may still have qualifications / softSkills until migrated in Strapi.
 *
 * @param {Record<string, unknown>} doc
 */
function normalizeLegacyDetailSections(doc) {
  /** @type {{ title: string, lines: string[] }[]} */
  const out = [];

  const qualifications = normalizeTextLines(doc.qualifications);
  if (qualifications.length) {
    out.push({ title: "Qualifications", lines: qualifications });
  }

  const softSkills = normalizeTextLines(doc.softSkills);
  if (softSkills.length) {
    out.push({ title: "Soft skills", lines: softSkills });
  }

  return out;
}

/**
 * @param {Record<string, unknown>} doc
 * @returns {{ title: string, lines: string[] }[]}
 */
export function resolveCareerJobDetailSections(doc) {
  if (!doc || typeof doc !== "object") return [];

  const fromSections = normalizeDetailSections(
    doc.detailSections ?? doc.DetailSections,
  );
  if (fromSections.length) return fromSections;

  return normalizeLegacyDetailSections(doc);
}

/**
 * Full job detail shape for JobDetailCard + detail banner.
 * @param {Record<string, unknown>} doc
 */
export function normalizeCareerJobDocument(doc) {
  if (!doc || typeof doc !== "object") return null;

  const slug = pickText(doc, ["slug", "Slug"]);
  const title = pickText(doc, ["title", "Title"]);
  if (!slug && !title) return null;

  const applyLink = pickText(doc, ["applyLink", "ApplyLink"]);
  const showBannerButton = pickBoolean(doc, [
    "showBannerButton",
    "ShowBannerButton",
  ]);
  const bannerButtonText = pickText(doc, [
    "bannerButtonText",
    "BannerButtonText",
  ]);
  const bannerDescription = pickText(doc, [
    "bannerDescription",
    "BannerDescription",
  ]);

  const detailSections = resolveCareerJobDetailSections(doc);

  return {
    id: doc.id ?? doc.documentId ?? slug,
    slug,
    title,
    location: pickText(doc, ["location", "Location"]),
    reportsTo: pickText(doc, ["reportsTo", "ReportsTo"]),
    experience: pickText(doc, ["experience", "Experience"]),
    objectives: pickText(doc, ["objectives", "Objectives"]),
    ...(applyLink ? { applyLink } : {}),
    bannerDescription,
    showBannerButton,
    bannerButtonText,
    detailSections,
    seo: doc.seo || null,
    link: slug ? careerJobHref(slug) : "",
    bannerBackLink: CAREER_BASE_PATH,
    ...extractPageHeadFields(doc),
  };
}

/**
 * Listing card shape for OpenPositions.
 * @param {Record<string, unknown>} doc
 */
export function normalizeCareerJobListItem(doc) {
  const full = normalizeCareerJobDocument(doc);
  if (!full?.slug || !full?.title) return null;
  return {
    id: full.id,
    title: full.title,
    location: full.location,
    slug: full.slug,
    link: full.link,
  };
}
