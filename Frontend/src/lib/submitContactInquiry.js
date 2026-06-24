import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  parseFetchErrorResponse,
  parseNetworkError,
} from "./parseApiError";
import { STRAPI_FETCH_NO_STORE } from "./strapiCache";

const COUNTRY_VALUES = ["India", "United States", "United Kingdom", "Other"];
const INQUIRY_TYPE_VALUES = ["General", "Sales", "Support"];

export const FORM_SOURCE_CONTACT_PAGE = "contact-page";
export const FORM_SOURCE_REQUEST_QUOTE = "request-quote";

const FORM_SOURCE_VALUES = [FORM_SOURCE_CONTACT_PAGE, FORM_SOURCE_REQUEST_QUOTE];

function pickEnum(value, allowed) {
  const text = typeof value === "string" ? value.trim() : "";
  return allowed.includes(text) ? text : null;
}

function buildSourceTrackingNote(payload = {}) {
  const parts = [];
  const formSource = pickEnum(payload.formSource, FORM_SOURCE_VALUES);
  if (formSource === FORM_SOURCE_REQUEST_QUOTE) {
    parts.push("Request a Quote popup");
  } else if (formSource === FORM_SOURCE_CONTACT_PAGE) {
    parts.push("Contact page form");
  }

  const sourcePageUrl =
    typeof payload.sourcePageUrl === "string" ? payload.sourcePageUrl.trim() : "";
  if (sourcePageUrl) parts.push(sourcePageUrl);

  if (!parts.length) return "";
  return `[Source] ${parts.join(" | ")}`;
}

function buildContactInquiryPayload(payload = {}, { includeTracking = true } = {}) {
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

  if (includeTracking) {
    const sourcePageUrl =
      typeof payload.sourcePageUrl === "string" ? payload.sourcePageUrl.trim() : "";
    if (sourcePageUrl) data.sourcePageUrl = sourcePageUrl;

    const formSource = pickEnum(payload.formSource, FORM_SOURCE_VALUES);
    if (formSource) data.formSource = formSource;
  }

  return data;
}

function isStaleTrackingFieldError(message) {
  return /invalid key (sourcePageUrl|formSource)/i.test(message);
}

async function postContactInquiry(base, data) {
  const url = `${base}/api/contact-inquiries`;
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    ...STRAPI_FETCH_NO_STORE,
    body: JSON.stringify({ data }),
  });
}

/**
 * POST contact inquiry to Strapi (Contact page + quote modal).
 * @param {Record<string, unknown>} payload
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
export async function submitContactInquiry(payload) {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    return {
      ok: false,
      error: "Contact service is unavailable. Strapi URL is not configured.",
    };
  }

  try {
    const withTracking = buildContactInquiryPayload(payload, {
      includeTracking: true,
    });
    let res = await postContactInquiry(base, withTracking);

    if (!res.ok) {
      const message = await parseFetchErrorResponse(
        res,
        "Unable to submit your inquiry. Please try again.",
      );

      if (isStaleTrackingFieldError(message)) {
        const fallback = buildContactInquiryPayload(payload, {
          includeTracking: false,
        });
        const sourceNote = buildSourceTrackingNote(payload);
        if (sourceNote) {
          const existing =
            typeof fallback.message === "string" ? fallback.message.trim() : "";
          fallback.message = existing
            ? `${existing}\n\n${sourceNote}`
            : sourceNote;
        }

        res = await postContactInquiry(base, fallback);
        if (res.ok) return { ok: true };

        return {
          ok: false,
          error: await parseFetchErrorResponse(
            res,
            "Unable to submit your inquiry. Please try again.",
          ),
        };
      }

      return { ok: false, error: message };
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
