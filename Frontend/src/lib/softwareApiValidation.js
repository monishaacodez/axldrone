import { unwrapStrapiDataDocument } from "./strapiDocument";

export class StrapiSoftwareValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "StrapiSoftwareValidationError";
  }
}

/**
 * @param {unknown} json
 * @returns {Record<string, unknown> | null}
 */
export function unwrapStrapiSoftwareDocument(json) {
  return unwrapStrapiDataDocument(json);
}

/**
 * @param {unknown} json
 * @throws {StrapiSoftwareValidationError}
 */
export function validateRawStrapiSoftwareResponse(json) {
  if (json === null || typeof json !== "object" || Array.isArray(json)) {
    throw new StrapiSoftwareValidationError("Software API: invalid response root");
  }
  if ("error" in json && json.error) {
    throw new StrapiSoftwareValidationError("Software API: Strapi error payload");
  }
  const doc = unwrapStrapiSoftwareDocument(json);
  if (!doc) {
    throw new StrapiSoftwareValidationError(
      "Software API: no entry in `data` (publish the Software entry for this slug and enable Public find on api::software.software).",
    );
  }
  const rawBlocks = doc.Blocks ?? doc.blocks ?? doc.sections;
  if (!Array.isArray(rawBlocks)) {
    throw new StrapiSoftwareValidationError("Software API: Blocks is not an array");
  }
  const badIndex = rawBlocks.findIndex(
    (b) => !b || typeof b !== "object" || typeof b.__component !== "string" || !b.__component.length,
  );
  if (badIndex !== -1) {
    throw new StrapiSoftwareValidationError(
      `Software API: invalid block at index ${badIndex} (missing __component)`,
    );
  }
  return true;
}

/**
 * @param {{ blocks?: unknown[] }} payload
 * @throws {StrapiSoftwareValidationError}
 */
export function validatePreparedSoftwarePagePayload(payload) {
  if (!payload || typeof payload !== "object") {
    throw new StrapiSoftwareValidationError("Software API: prepared payload missing");
  }
  const blocks = payload.blocks;
  if (!Array.isArray(blocks) || blocks.length === 0) {
    throw new StrapiSoftwareValidationError(
      "Software API: no renderable blocks after mapping (publish Software in Strapi or add blocks).",
    );
  }
  return true;
}
