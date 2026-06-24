import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_SUPPORT } from "./strapiCache";
import { buildStrapiSingleTypeQuery } from "./strapiRestQuery";
import { markStrapiPublishedRead } from "./strapiPublishedRead";

export const getSupportPageData = cache(async () => {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiSingleTypeQuery({ pLevel: 12 });

  try {
    const res = await fetch(
      `${base}/api/support?${qs.toString()}`,
      buildStrapiDocumentFetchInit([STRAPI_TAG_SUPPORT]),
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
});
