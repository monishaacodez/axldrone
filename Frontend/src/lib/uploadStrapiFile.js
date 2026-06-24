import {
  parseFetchErrorResponse,
  parseNetworkError,
} from "./parseApiError";
import { STRAPI_FETCH_NO_STORE } from "./strapiCache";

/**
 * @param {unknown} json
 * @returns {Record<string, unknown> | null}
 */
function pickUploadedFile(json) {
  if (Array.isArray(json) && json[0] && typeof json[0] === "object") {
    return json[0];
  }
  if (json && typeof json === "object") {
    const data = json.data;
    if (Array.isArray(data) && data[0] && typeof data[0] === "object") {
      return data[0];
    }
  }
  return null;
}

/**
 * @param {Record<string, unknown> | null | undefined} uploaded
 * @returns {number | string | null}
 */
export function resolveUploadedFileId(uploaded) {
  if (!uploaded || typeof uploaded !== "object") return null;
  if (typeof uploaded.id === "number" && Number.isFinite(uploaded.id)) {
    return uploaded.id;
  }
  if (typeof uploaded.documentId === "string" && uploaded.documentId.trim()) {
    return uploaded.documentId.trim();
  }
  return null;
}

/**
 * POST a file to Strapi `/api/upload` (public role must have upload permission).
 * @param {string} base
 * @param {File | Blob} file
 * @param {string} [filename]
 * @returns {Promise<{ ok: true, fileId: number | string, fileName: string } | { ok: false, error: string }>}
 */
export async function uploadStrapiFile(base, file, filename = "") {
  if (!base) {
    return { ok: false, error: "Upload service is unavailable." };
  }
  if (!file) {
    return { ok: false, error: "No file selected." };
  }

  const formData = new FormData();
  const name =
    (typeof filename === "string" && filename.trim()) ||
    (file instanceof File && file.name) ||
    "upload";
  formData.append("files", file, name);

  const url = `${base.replace(/\/$/, "")}/api/upload`;

  try {
    const res = await fetch(url, {
      method: "POST",
      ...STRAPI_FETCH_NO_STORE,
      body: formData,
    });

    if (!res.ok) {
      return {
        ok: false,
        error: await parseFetchErrorResponse(
          res,
          "Unable to upload your file. Please try again.",
        ),
      };
    }

    const json = await res.json();
    const uploaded = pickUploadedFile(json);
    const fileId = resolveUploadedFileId(uploaded);
    if (!fileId) {
      return {
        ok: false,
        error: "Upload succeeded but the file reference was missing. Please try again.",
      };
    }

    const uploadedName =
      (typeof uploaded?.name === "string" && uploaded.name.trim()) || name;

    return { ok: true, fileId, fileName: uploadedName };
  } catch (error) {
    return {
      ok: false,
      error: parseNetworkError(
        error,
        "Network error while uploading your file. Please try again.",
      ),
    };
  }
}
