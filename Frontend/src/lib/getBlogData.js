import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { applyPublishedBlogDetailsToView } from "./applyPublishedBlogDetailsToView";
import { fetchAllPublishedBlogDetails } from "./fetchAllPublishedBlogDetails";
import { fetchBlogDocument } from "./fetchBlogDocument";
import { normalizeBlogDocument } from "./normalizeBlogDocument";

const OP = "getBlogData";

export const getBlogData = cache(async () => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  const [data, publishedDetails] = await Promise.all([
    fetchBlogDocument(),
    fetchAllPublishedBlogDetails(),
  ]);
  if (!data) return null;
  const view = normalizeBlogDocument(data);
  return applyPublishedBlogDetailsToView(view, publishedDetails);
});
