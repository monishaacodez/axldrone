import { applyPublishedDetailsToListingView } from "./applyPublishedDetailsToListingView";

/**
 * @param {Record<string, unknown> | null} view
 * @param {Record<string, unknown>[]} detailDocs
 */
export function applyPublishedNewsDetailsToView(view, detailDocs = []) {
  return applyPublishedDetailsToListingView(view, detailDocs, {
    sectionTitleDefault: "Latest news",
    detailBasePath: "/news",
    defaultButtonText: "Read more",
    gridImageKeys: ["newsGridImage", "blogGridImage"],
  });
}
