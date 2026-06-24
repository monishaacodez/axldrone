/**
 * Extract human-readable error text from Strapi / REST error payloads.
 * @param {unknown} json
 * @returns {string}
 */
export function parseStrapiErrorBody(json) {
  if (json == null) return "";
  if (typeof json === "string") return json.trim();

  if (typeof json !== "object") return "";

  /** @type {Record<string, unknown>} */
  const root = /** @type {Record<string, unknown>} */ (json);
  const err = root.error && typeof root.error === "object" ? root.error : root;

  if (typeof err === "string") return err.trim();

  /** @type {Record<string, unknown>} */
  const errorObj = /** @type {Record<string, unknown>} */ (err);
  const messages = [];

  if (typeof errorObj.message === "string" && errorObj.message.trim()) {
    messages.push(errorObj.message.trim());
  } else if (typeof root.message === "string" && root.message.trim()) {
    messages.push(root.message.trim());
  }

  const details =
    errorObj.details && typeof errorObj.details === "object"
      ? /** @type {Record<string, unknown>} */ (errorObj.details).errors
      : errorObj.errors;

  if (Array.isArray(details)) {
    for (const item of details) {
      if (!item || typeof item !== "object") continue;
      /** @type {Record<string, unknown>} */
      const entry = /** @type {Record<string, unknown>} */ (item);
      const path = Array.isArray(entry.path)
        ? entry.path.filter(Boolean).join(".")
        : typeof entry.path === "string"
          ? entry.path
          : "";
      const fieldMessage =
        typeof entry.message === "string"
          ? entry.message
          : typeof entry.msg === "string"
            ? entry.msg
            : "";

      if (!fieldMessage.trim()) continue;
      messages.push(path ? `${path}: ${fieldMessage.trim()}` : fieldMessage.trim());
    }
  }

  return [...new Set(messages.filter(Boolean))].join(" ");
}

/**
 * @param {Response} res
 * @param {string} fallback
 * @returns {Promise<string>}
 */
export async function parseFetchErrorResponse(res, fallback) {
  try {
    const json = await res.json();
    const parsed = parseStrapiErrorBody(json);
    if (parsed) return parsed;
  } catch {
    // ignore JSON parse failures
  }

  const statusPart = [res.status, res.statusText].filter(Boolean).join(" ").trim();
  return statusPart ? `${fallback} (${statusPart})` : fallback;
}

/**
 * @param {unknown} error
 * @param {string} fallback
 * @returns {string}
 */
export function parseNetworkError(error, fallback) {
  if (error instanceof Error && error.message.trim()) {
    return error.message.trim();
  }
  if (typeof error === "string" && error.trim()) {
    return error.trim();
  }
  return fallback;
}
