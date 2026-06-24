import { applyPublishedDetailsToListingView } from "./applyPublishedDetailsToListingView";

/**
 * @param {Record<string, unknown> | null} view
 * @param {Record<string, unknown>[]} detailDocs
 */
export function applyPublishedBlogDetailsToView(view, detailDocs = []) {
  return applyPublishedDetailsToListingView(view, detailDocs, {
    sectionTitleDefault: "Blog insights",
    detailBasePath: "/blog",
    defaultButtonText: "Read Blog",
    gridImageKeys: ["blogGridImage"],
  });
}
