import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { SOFTWARE_PAGE_SLUG } from "./softwarePageSlug";
import {
  logSoftwareCmsHttpError,
  logSoftwareCmsJsonError,
  logSoftwareCmsMissingOrigin,
  logSoftwareCmsNetworkError,
} from "./softwarePageApiLog";

import { buildStrapiDocumentFetchInit, STRAPI_TAG_SOFTWARE } from "./strapiCache";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { markStrapiPublishedRead } from "./strapiPublishedRead";

export class SoftwareFetchHttpError extends Error {
  constructor(message) {
    super(message);
    this.name = "SoftwareFetchHttpError";
  }
}

export class SoftwareFetchJsonError extends Error {
  constructor(message) {
    super(message);
    this.name = "SoftwareFetchJsonError";
  }
}

export class MissingStrapiOriginError extends Error {
  constructor(message) {
    super(message);
    this.name = "MissingStrapiOriginError";
  }
}

/**
 * Fetch one published Software entry by slug (collection type `api::software.software`).
 * @param {string} [slug]
 */
export const getSoftwareData = cache(async (slug = SOFTWARE_PAGE_SLUG) => {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logSoftwareCmsMissingOrigin("getSoftwareData");
    throw new MissingStrapiOriginError("getSoftwareData: missing Strapi URL.");
  }

  const trimmed = typeof slug === "string" ? slug.trim() : SOFTWARE_PAGE_SLUG;
  const qs = buildStrapiListQuery({
    pLevel: 12,
    pageSize: 1,
    slug: trimmed || SOFTWARE_PAGE_SLUG,
  });

  const url = `${base}/api/softwares?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_SOFTWARE]));

    if (!res.ok) {
      await logSoftwareCmsHttpError(url, res, "getSoftwareData");
      throw new SoftwareFetchHttpError(
        `getSoftwareData: HTTP ${res.status} ${res.statusText || ""}`,
      );
    }

    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logSoftwareCmsJsonError(url, parseErr, "getSoftwareData");
      throw new SoftwareFetchJsonError("Software API: response body is not valid JSON");
    }

    return json;
  } catch (err) {
    if (
      err instanceof MissingStrapiOriginError ||
      err instanceof SoftwareFetchHttpError ||
      err instanceof SoftwareFetchJsonError
    ) {
      throw err;
    }
    logSoftwareCmsNetworkError(url, err, "getSoftwareData");
    throw err;
  }
});
