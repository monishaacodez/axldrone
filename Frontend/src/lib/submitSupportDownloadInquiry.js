import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  parseFetchErrorResponse,
  parseNetworkError,
} from "./parseApiError";
import { STRAPI_FETCH_NO_STORE } from "./strapiCache";

/**
 * POST support download popup form to Strapi.
 * @param {Record<string, unknown>} payload
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
export async function submitSupportDownloadInquiry(payload) {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    return {
      ok: false,
      error: "Download service is unavailable. Strapi URL is not configured.",
    };
  }

  const url = `${base}/api/support-download-inquiries`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      ...STRAPI_FETCH_NO_STORE,
      body: JSON.stringify({
        data: {
          name: payload.name || "",
          email: payload.email || "",
          mobile: payload.mobile || "",
          productTitle: payload.productTitle || "",
        },
      }),
    });

    if (!res.ok) {
      const message = await parseFetchErrorResponse(
        res,
        "Unable to verify your details. Please try again.",
      );
      return { ok: false, error: message };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: parseNetworkError(
        error,
        "Network error while verifying your details. Please try again.",
      ),
    };
  }
}
