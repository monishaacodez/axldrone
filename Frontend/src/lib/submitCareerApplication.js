import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  parseFetchErrorResponse,
  parseNetworkError,
} from "./parseApiError";
import { STRAPI_FETCH_NO_STORE } from "./strapiCache";
import { uploadStrapiFile } from "./uploadStrapiFile";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const RESUME_EXT_RE = /\.(pdf|doc|docx)$/i;

/**
 * @param {File | Blob | null | undefined} file
 * @returns {string}
 */
function validateResumeFile(file) {
  if (!file) return "Please upload your resume.";
  if (file.size > MAX_RESUME_BYTES) {
    return "Resume must be 5 MB or smaller.";
  }
  const name = file instanceof File ? file.name : "";
  if (!name || !RESUME_EXT_RE.test(name)) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }
  return "";
}

/**
 * POST career job application to Strapi (uploads resume, then creates entry).
 * @param {Record<string, unknown>} payload
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
export async function submitCareerApplication(payload) {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    return {
      ok: false,
      error: "Application service is unavailable. Strapi URL is not configured.",
    };
  }

  const resumeFile = payload.resumeFile;
  const resumeError = validateResumeFile(resumeFile);
  if (resumeError) {
    return { ok: false, error: resumeError };
  }

  const upload = await uploadStrapiFile(
    base,
    resumeFile,
    typeof payload.resumeFileName === "string" ? payload.resumeFileName : "",
  );
  if (!upload.ok) {
    return { ok: false, error: upload.error };
  }

  const url = `${base}/api/career-applications`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      ...STRAPI_FETCH_NO_STORE,
      body: JSON.stringify({
        data: {
          jobTitle: payload.jobTitle || "",
          jobSlug: payload.jobSlug || "",
          fullName: payload.fullName || "",
          qualification: payload.qualification || "",
          experience: payload.experience || "",
          email: payload.email || "",
          mobile: payload.mobile || "",
          currentCity: payload.currentCity || "",
          currentCTC: payload.currentCTC || "",
          resume: upload.fileId,
          resumeFileName: upload.fileName || payload.resumeFileName || "",
          consent: Boolean(payload.consent),
        },
      }),
    });

    if (!res.ok) {
      const message = await parseFetchErrorResponse(
        res,
        "Unable to submit your application. Please try again.",
      );
      return { ok: false, error: message };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: parseNetworkError(
        error,
        "Network error while submitting your application. Please try again.",
      ),
    };
  }
}
