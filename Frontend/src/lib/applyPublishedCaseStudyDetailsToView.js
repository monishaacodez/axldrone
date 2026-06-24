import { applyPublishedDetailsToListingView } from "./applyPublishedDetailsToListingView";

/**
 * @param {Record<string, unknown> | null} view
 * @param {Record<string, unknown>[]} detailDocs
 */
export function applyPublishedCaseStudyDetailsToView(view, detailDocs = []) {
  return applyPublishedDetailsToListingView(view, detailDocs, {
    sectionTitleDefault: "Industry Insights",
    detailBasePath: "/case-studies",
    defaultButtonText: "Read Case Study",
    gridImageKeys: ["caseGridImage", "blogGridImage", "gridImage"],
  });
}
