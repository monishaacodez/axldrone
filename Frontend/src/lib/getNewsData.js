import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { logStrapiMissingOrigin } from "./strapiApiLog";
import { applyPublishedNewsDetailsToView } from "./applyPublishedNewsDetailsToView";
import { fetchAllPublishedNewsDetails } from "./fetchAllPublishedNewsDetails";
import { fetchNewsDocument } from "./fetchNewsDocument";
import { normalizeNewsDocument } from "./normalizeNewsDocument";

const OP = "getNewsData";

export const getNewsData = cache(async () => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  const [data, publishedDetails] = await Promise.all([
    fetchNewsDocument(),
    fetchAllPublishedNewsDetails(),
  ]);
  if (!data) return null;
  const view = normalizeNewsDocument(data);
  return applyPublishedNewsDetailsToView(view, publishedDetails);
});
