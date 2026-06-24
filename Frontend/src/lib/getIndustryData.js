import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { fetchIndustryDocument } from "./fetchIndustryDocument";
import { normalizeIndustryDocument } from "./normalizeIndustry";
import { getIndustryBySlug } from "./getIndustryBySlug";

const OP = "getIndustryData";

/**
 * @param {string} [slug]
 */
export const getIndustryData = async (slug) => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  if (typeof slug === "string" && slug.trim()) {
    return getIndustryBySlug(slug);
  }
  const data = await fetchIndustryDocument();
  if (!data) return null;
  return normalizeIndustryDocument(data);
};
