import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiMissingOrigin,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
  logStrapiRecoverable,
} from "./strapiApiLog";

import { buildStrapiFetchInit, STRAPI_TAG_BLOG } from "./strapiCache";

const OP = "getArticleBySlug";

/**
 * @returns {Promise<Record<string, unknown> | null>}
 */
export const getArticleBySlug = cache(async (slug) => {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  if (!slug) {
    logStrapiRecoverable(OP, "empty_slug", { slug });
    return null;
  }

  const qs = new URLSearchParams();
  qs.set("filters[slug][$eq]", slug);
  qs.set("populate[seo][populate][metaImage]", "true");
  qs.set("populate[cover]", "true");

  const url = `${base}/api/articles?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_BLOG]));

    if (!res.ok) {
      await logStrapiHttpFailure(OP, url, res);
      return null;
    }

    try {
      const json = await res.json();
      return unwrapStrapiDataDocument(json);
    } catch (parseErr) {
      logStrapiJsonParseFailure(OP, url, parseErr);
      return null;
    }
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
});
