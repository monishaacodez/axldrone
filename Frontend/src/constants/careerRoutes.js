export const CAREER_BASE_PATH = "/career";

/** @param {string} [slug] */
export function careerJobHref(slug) {
  const s = typeof slug === "string" ? slug.trim() : "";
  if (!s) return CAREER_BASE_PATH;
  return `${CAREER_BASE_PATH}/${s}`;
}
