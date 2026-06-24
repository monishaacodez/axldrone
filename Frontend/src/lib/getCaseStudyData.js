import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { applyPublishedCaseStudyDetailsToView } from "./applyPublishedCaseStudyDetailsToView";
import { fetchAllPublishedCaseStudyDetails } from "./fetchAllPublishedCaseStudyDetails";
import { fetchCaseStudyDocument } from "./fetchCaseStudyDocument";
import { normalizeCaseStudyDocument } from "./normalizeCaseStudyDocument";

const OP = "getCaseStudyData";

export const getCaseStudyData = cache(async () => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  const [data, publishedDetails] = await Promise.all([
    fetchCaseStudyDocument(),
    fetchAllPublishedCaseStudyDetails(),
  ]);
  if (!data) return null;
  const view = normalizeCaseStudyDocument(data);
  return applyPublishedCaseStudyDetailsToView(view, publishedDetails);
});
