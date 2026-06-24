import { STRAPI_URL_ENV_LIST } from "./apiUrl";

/**
 * Homepage Strapi/CMS errors — optimized for **Vercel Runtime / Functions logs**.
 *
 * **Filter logs:** search for `HomePageCMS`
 */

export const HOME_CMS_TAG = "HomePageCMS";

function envPresence() {
  /** @type {Record<string, boolean>} */
  const out = {};
  for (const key of STRAPI_URL_ENV_LIST) {
    const v = process.env[key];
    out[key] = typeof v === "string" && v.trim().length > 0;
  }
  return out;
}

function base(extra = {}) {
  return {
    tag: HOME_CMS_TAG,
    vercel: process.env.VERCEL === "1",
    nodeEnv: process.env.NODE_ENV,
    ...extra,
  };
}

/** No `NEXT_PUBLIC_API_URL` / `STRAPI_*` resolving to a usable origin */
export function logHomeCmsMissingOrigin(phase = "getHomeData") {
  console.error(`[${HOME_CMS_TAG}] MISSING_STRAPI_ORIGIN`, {
    ...base({
      phase,
      code: "MISSING_STRAPI_ORIGIN",
      message:
        "Strapi URL missing. Set NEXT_PUBLIC_API_URL or STRAPI_URL in Vercel → Environment Variables → Production, then redeploy.",
      envPresence: envPresence(),
    }),
  });
}

export async function logHomeCmsHttpError(url, res, phase = "getHomeData") {
  let bodySnippet = "";
  try {
    const text = await res.text();
    bodySnippet = text.length > 1500 ? `${text.slice(0, 1500)}…` : text;
  } catch (e) {
    bodySnippet = `[read body failed: ${e?.message ?? e}]`;
  }

  console.error(`[${HOME_CMS_TAG}] STRAPI_HTTP_ERROR`, {
    ...base({
      phase,
      code: "HTTP_ERROR",
      url,
      status: res.status,
      statusText: res.statusText,
      bodySnippet,
    }),
  });
}

export function logHomeCmsJsonError(url, err, phase = "getHomeData") {
  console.error(`[${HOME_CMS_TAG}] STRAPI_RESPONSE_NOT_JSON`, {
    ...base({
      phase,
      code: "JSON_PARSE_ERROR",
      url,
      message: err?.message ?? String(err),
      stack: err?.stack,
    }),
  });
}

/** `fetch()` threw (DNS, TLS, socket, timeout, etc.) */
export function logHomeCmsNetworkError(url, err, phase = "getHomeData") {
  console.error(`[${HOME_CMS_TAG}] FETCH_FAILED`, {
    ...base({
      phase,
      code: "NETWORK_ERROR",
      url,
      message: err?.message ?? String(err),
      name: err?.name,
      stack: err?.stack,
      cause:
        err && typeof err === "object" && "cause" in err ? String(err.cause) : undefined,
    }),
  });
}

/**
 * JSON received but mapping/validation failed (wrong shape, empty blocks, etc.)
 * @param {string} phase e.g. `validateRaw`, `prepareHomePageData`, `validatePreparedPayload`
 */
export function logHomeCmsPipelineError(phase, err, detail = {}) {
  console.error(`[${HOME_CMS_TAG}] PIPELINE_ERROR`, {
    ...base({
      phase,
      code: "PIPELINE_OR_VALIDATION",
      message: err?.message ?? String(err),
      name: err?.name,
      stack: err?.stack,
      ...detail,
    }),
  });
}

/** `getHomeForMetadata` runs outside the fatal path — still surfaced as error so you notice */
export function logHomeCmsMetadataPrefetchFailed(err) {
  console.error(`[${HOME_CMS_TAG}] METADATA_PREFETCH_FAILED`, {
    ...base({
      phase: "getHomeForMetadata",
      code: "METADATA_PARALLEL_FETCH_FAILED",
      message: err?.message ?? String(err),
      name: err?.name,
      stack: err?.stack,
      hint: "SEO may fall back to defaults; homepage body load is separate.",
    }),
  });
}

/** Last resort: homepage component caught an error showing the fallback UI */
export function logHomeCmsPageFatal(err) {
  console.error(`[${HOME_CMS_TAG}] HOMEPAGE_RENDER_FALLBACK`, {
    ...base({
      phase: "app/page.js",
      code: "UNHANDLED_PIPELINE_THROW",
      message: err?.message ?? String(err),
      name: err?.name,
      stack: err?.stack,
      hint: "User sees CMS unavailable. Check PIPELINE_* and STRAPI_* logs above.",
    }),
  });
}
