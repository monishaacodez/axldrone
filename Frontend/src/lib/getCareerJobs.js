import { cache } from "react";
import { fetchCareerJobs } from "./fetchCareerJobs";
import {
  normalizeCareerJobDocument,
  normalizeCareerJobListItem,
} from "./normalizeCareerJob";

export const getCareerJobs = cache(async () => {
  const rows = await fetchCareerJobs();
  return rows.map(normalizeCareerJobListItem).filter(Boolean);
});

/**
 * @param {string} slug
 */
export const getCareerJobBySlug = cache(async (slug) => {
  const needle = (slug || "").trim().toLowerCase();
  if (!needle) return null;

  const rows = await fetchCareerJobs(needle);
  const match =
    rows.find((row) => {
      const s = typeof row?.slug === "string" ? row.slug.trim().toLowerCase() : "";
      return s === needle;
    }) || rows[0];

  if (!match) return null;
  return normalizeCareerJobDocument(match);
});

/**
 * @returns {Promise<string[]>}
 */
export async function getCareerJobSlugs() {
  const rows = await fetchCareerJobs();
  return rows
    .map((row) => (typeof row?.slug === "string" ? row.slug.trim() : ""))
    .filter(Boolean);
}
