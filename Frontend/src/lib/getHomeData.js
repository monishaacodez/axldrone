import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_HOME } from "./strapiCache";
import { buildStrapiSingleTypeQuery } from "./strapiRestQuery";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import { StrapiHomeValidationError } from "./homeApiValidation";
import {
  logHomeCmsHttpError,
  logHomeCmsJsonError,
  logHomeCmsMissingOrigin,
  logHomeCmsNetworkError,
} from "./homePageApiLog";

export class HomeFetchHttpError extends Error {
  constructor(message) {
    super(message);
    this.name = "HomeFetchHttpError";
  }
}

export class HomeFetchJsonError extends Error {
  constructor(message) {
    super(message);
    this.name = "HomeFetchJsonError";
  }
}

export class MissingStrapiOriginError extends Error {
  constructor(message) {
    super(message);
    this.name = "MissingStrapiOriginError";
  }
}

/**
 * Homepage JSON from Strapi `/api/home` — errors log with **`[HomePageCMS]`** for Vercel filtering.
 */
export const getHomeData = cache(async () => {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logHomeCmsMissingOrigin("getHomeData");
    throw new MissingStrapiOriginError(
      "getHomeData: missing Strapi URL — see HomePageCMS MISSING_STRAPI_ORIGIN log.",
    );
  }

  const qs = buildStrapiSingleTypeQuery({ pLevel: 12 });
  const url = `${base}/api/home?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_HOME]));

    if (!res.ok) {
      await logHomeCmsHttpError(url, res, "getHomeData");
      throw new HomeFetchHttpError(
        `getHomeData: HTTP ${res.status} ${res.statusText || ""}`,
      );
    }

    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logHomeCmsJsonError(url, parseErr, "getHomeData");
      throw new HomeFetchJsonError("Home API: response body is not valid JSON");
    }

    return json;
  } catch (err) {
    if (err instanceof StrapiHomeValidationError) {
      throw err;
    }
    if (
      err instanceof MissingStrapiOriginError ||
      err instanceof HomeFetchHttpError ||
      err instanceof HomeFetchJsonError
    ) {
      throw err;
    }
    logHomeCmsNetworkError(url, err, "getHomeData");
    throw err;
  }
});
