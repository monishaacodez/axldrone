import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  parseFetchErrorResponse,
  parseNetworkError,
} from "./parseApiError";
import { STRAPI_FETCH_NO_STORE } from "./strapiCache";

const COUNTRY_VALUES = ["India", "United States", "United Kingdom", "Other"];
const INQUIRY_TYPE_VALUES = ["General", "Sales", "Support"];

function pickEnum(value, allowed) {
  const text = typeof value === "string" ? value.trim() : "";
  return allowed.includes(text) ? text : null;
}

function buildRequestQuotePayload(payload = {}) {
  /** @type {Record<string, unknown>} */
  const data = {
    fullName: payload.fullName || "",
    designation: payload.designation || "",
    phone: payload.phone || "",
    email: payload.email || "",
    companyName: payload.companyName || "",
    message: payload.message || "",
    consent: Boolean(payload.consent),
  };

  const country = pickEnum(payload.country, COUNTRY_VALUES);
  if (country) data.country = country;

  const inquiryType = pickEnum(payload.inquiryType, INQUIRY_TYPE_VALUES);
  if (inquiryType) data.inquiryType = inquiryType;

  const sourcePageUrl =
    typeof payload.sourcePageUrl === "string" ? payload.sourcePageUrl.trim() : "";
  if (sourcePageUrl) data.sourcePageUrl = sourcePageUrl;

  return data;
}

/**
 * POST Request a Quote popup form to Strapi.
 * @param {Record<string, unknown>} payload
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
export async function submitRequestQuoteInquiry(payload) {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    return {
      ok: false,
      error: "Contact service is unavailable. Strapi URL is not configured.",
    };
  }

  const url = `${base}/api/request-quote-inquiries`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      ...STRAPI_FETCH_NO_STORE,
      body: JSON.stringify({ data: buildRequestQuotePayload(payload) }),
    });

    if (!res.ok) {
      return {
        ok: false,
        error: await parseFetchErrorResponse(
          res,
          "Unable to submit your inquiry. Please try again.",
        ),
      };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: parseNetworkError(
        error,
        "Network error while submitting your inquiry. Please try again.",
      ),
    };
  }
}
