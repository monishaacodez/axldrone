import { STRAPI_URL_ENV_LIST } from "./apiUrl";

/**
 * Structured Strapi/API logging for Vercel Runtime Logs / local stdout.
 * Search logs for `[StrapiAPI]` or `scope:StrapiAPI`.
 */

/** Which Strapi-related env vars are set (truthy trimmed value), for debugging missing API URL */
export function strapiOriginEnvPresence() {
  /** @type {Record<string, boolean>} */
  const out = {};
  for (const key of STRAPI_URL_ENV_LIST) {
    const v = process.env[key];
    out[key] = typeof v === "string" && v.trim().length > 0;
  }
  return out;
}

function baseContext(operation) {
  return {
    scope: "StrapiAPI",
    operation,
    vercel: process.env.VERCEL === "1",
    nodeEnv: process.env.NODE_ENV,
  };
}

export function logStrapiMissingOrigin(operation) {
  console.error("[StrapiAPI]", {
    ...baseContext(operation),
    code: "MISSING_STRAPI_ORIGIN",
    message:
      "No Strapi URL in environment. Set NEXT_PUBLIC_API_URL (or STRAPI_URL, etc.) and redeploy.",
    envPresence: strapiOriginEnvPresence(),
    envKeys: STRAPI_URL_ENV_LIST,
  });
}

/**
 * @param {Response} res
 * @returns {Promise<string>}
 */
async function readFailureBodySnippet(res) {
  try {
    const t = await res.text();
    return t.length > 1200 ? `${t.slice(0, 1200)}…` : t;
  } catch (e) {
    return `[failed to read body: ${e?.message ?? e}]`;
  }
}

export async function logStrapiHttpFailure(operation, url, res) {
  // Published-only reads return 404 when unpublished — callers map that to notFound().
  if (res.status === 404) return;

  const bodySnippet = await readFailureBodySnippet(res);
  console.error("[StrapiAPI]", {
    ...baseContext(operation),
    code: "HTTP_ERROR",
    message: `Strapi returned ${res.status} ${res.statusText || ""}`,
    url,
    status: res.status,
    statusText: res.statusText,
    bodySnippet,
  });
}

export function logStrapiNetworkFailure(operation, url, err) {
  console.error("[StrapiAPI]", {
    ...baseContext(operation),
    code: "NETWORK_OR_FETCH_FAILED",
    message: err?.message ?? String(err),
    url,
    stack: typeof err?.stack === "string" ? err.stack : undefined,
    name: err?.name,
    cause:
      err && typeof err === "object" && "cause" in err
        ? String(/** @type {{ cause?: unknown }} */ (err).cause)
        : undefined,
  });
}

export function logStrapiJsonParseFailure(operation, url, parseErr) {
  console.error("[StrapiAPI]", {
    ...baseContext(operation),
    code: "JSON_PARSE_ERROR",
    message: parseErr?.message ?? String(parseErr),
    url,
  });
}

/** Non-fatal path (metadata fallbacks etc.) — still ERROR level so Vercel shows it */
export function logStrapiRecoverable(operation, reason, detail = {}) {
  console.error("[StrapiAPI]", {
    ...baseContext(operation),
    code: "RECOVERABLE",
    reason,
    ...detail,
  });
}

export function logStrapiUnhandled(operation, phase, err) {
  console.error("[StrapiAPI]", {
    ...baseContext(operation),
    code: "UNHANDLED",
    phase,
    message: err?.message ?? String(err),
    stack: err?.stack,
  });
}
