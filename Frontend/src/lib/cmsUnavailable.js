import { notFound } from "next/navigation";
import { resolveStrapiOriginFromEnv } from "./apiUrl";

export class CmsUnavailableError extends Error {
  constructor(message) {
    super(
      message ||
        "We could not load fresh content from Strapi right now. Please refresh in a moment.",
    );
    this.name = "CmsUnavailableError";
  }
}

/**
 * @param {unknown} error
 */
export function isCmsUnavailableError(error) {
  return (
    error instanceof CmsUnavailableError ||
    (error &&
      typeof error === "object" &&
      /** @type {{ name?: string }} */ (error).name === "CmsUnavailableError")
  );
}

/**
 * @param {string} [message]
 */
export function throwCmsUnavailable(message) {
  throw new CmsUnavailableError(message);
}

/**
 * Resolve CMS view or 404 when the entry is missing/unpublished.
 *
 * @template T
 * @param {T | null | undefined} view
 * @param {{ treatMissingAsUnavailable?: boolean }} [options]
 * @returns {Promise<T>}
 */
export async function requireCmsView(view, options = {}) {
  if (view) return view;

  if (!resolveStrapiOriginFromEnv()) {
    throw new CmsUnavailableError();
  }

  if (options.treatMissingAsUnavailable) {
    throw new CmsUnavailableError();
  }

  notFound();
}

/**
 * When every slug list is empty while Strapi is configured, treat as API outage.
 * @param {Array<string[] | null | undefined>} slugLists
 */
export function throwIfCmsCatalogEmpty(slugLists) {
  if (!resolveStrapiOriginFromEnv()) {
    throw new CmsUnavailableError();
  }
  const hasAny = slugLists.some((list) => Array.isArray(list) && list.length > 0);
  if (!hasAny) {
    throw new CmsUnavailableError();
  }
}
