import { STRAPI_URL_ENV_LIST } from "./apiUrl";

/** Filter logs: `SoftwarePageCMS` */
export const SOFTWARE_CMS_TAG = "SoftwarePageCMS";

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
    tag: SOFTWARE_CMS_TAG,
    vercel: process.env.VERCEL === "1",
    nodeEnv: process.env.NODE_ENV,
    ...extra,
  };
}

export function logSoftwareCmsMissingOrigin(phase = "getSoftwareData") {
  console.error(`[${SOFTWARE_CMS_TAG}] MISSING_STRAPI_ORIGIN`, {
    ...base({
      phase,
      code: "MISSING_STRAPI_ORIGIN",
      message:
        "Strapi URL missing. Set NEXT_PUBLIC_API_URL or STRAPI_URL for the Software page fetch.",
      envPresence: envPresence(),
    }),
  });
}

export async function logSoftwareCmsHttpError(url, res, phase = "getSoftwareData") {
  let bodySnippet = "";
  try {
    const text = await res.text();
    bodySnippet = text.length > 1500 ? `${text.slice(0, 1500)}…` : text;
  } catch (e) {
    bodySnippet = `[read body failed: ${e?.message ?? e}]`;
  }
  console.error(`[${SOFTWARE_CMS_TAG}] STRAPI_HTTP_ERROR`, {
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

export function logSoftwareCmsJsonError(url, err, phase = "getSoftwareData") {
  console.error(`[${SOFTWARE_CMS_TAG}] STRAPI_RESPONSE_NOT_JSON`, {
    ...base({
      phase,
      code: "JSON_PARSE_ERROR",
      url,
      message: err?.message ?? String(err),
      stack: err?.stack,
    }),
  });
}

export function logSoftwareCmsNetworkError(url, err, phase = "getSoftwareData") {
  console.error(`[${SOFTWARE_CMS_TAG}] FETCH_FAILED`, {
    ...base({
      phase,
      code: "NETWORK_OR_FETCH_FAILED",
      url,
      message: err?.message ?? String(err),
      stack: err?.stack,
    }),
  });
}

export function logSoftwareCmsPipelineError(phase, err, extra = {}) {
  console.error(`[${SOFTWARE_CMS_TAG}] PIPELINE_ERROR`, {
    ...base({
      phase,
      code: "PIPELINE_ERROR",
      message: err?.message ?? String(err),
      stack: err?.stack,
      ...extra,
    }),
  });
}

export function logSoftwareCmsPageFatal(err) {
  console.error(`[${SOFTWARE_CMS_TAG}] PAGE_FATAL`, {
    ...base({
      phase: "SoftwarePage",
      code: "PAGE_FATAL",
      message: err?.message ?? String(err),
      stack: err?.stack,
    }),
  });
}
