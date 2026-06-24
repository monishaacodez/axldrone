/**
 * Strapi REST `/api/home` — envelope + shape checks before mapping.
 * Throws on invalid data so failures surface in server logs (e.g. Vercel Runtime Logs).
 */

export class StrapiHomeValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "StrapiHomeValidationError";
  }
}

function logValidation(prefix, message, details) {
  console.error(`[Home][${prefix}] ${message}`, details ?? {});
}

/** Same shape logic as prepareHomePageData (single source for unwrap). */
export function unwrapStrapiHomeDocument(json) {
  const d = json?.data;
  if (!d || typeof d !== "object") return null;
  return d.attributes && typeof d.attributes === "object" ? { ...d, ...d.attributes } : d;
}

/**
 * @param {unknown} json - Parsed JSON from Strapi
 * @throws {Error} if response is not a valid home document with non-empty blocks
 */
export function validateRawStrapiHomeResponse(json) {
  if (json === null || typeof json !== "object" || Array.isArray(json)) {
    logValidation("validateRaw", "Response is not a plain object.", {
      type: json === null ? "null" : Array.isArray(json) ? "array" : typeof json,
    });
    throw new StrapiHomeValidationError("Home API: invalid response root");
  }

  if ("error" in json && json.error) {
    logValidation("validateRaw", "Strapi returned an error object.", { error: json.error });
    throw new StrapiHomeValidationError("Home API: Strapi error payload");
  }

  const home = unwrapStrapiHomeDocument(json);
  if (!home) {
    logValidation("validateRaw", "Missing or invalid `data` envelope.", {
      topLevelKeys: Object.keys(json),
    });
    throw new StrapiHomeValidationError("Home API: missing `data`");
  }

  const rawBlocks = home.sections ?? home.Blocks ?? home.blocks;

  if (!Array.isArray(rawBlocks)) {
    logValidation("validateRaw", "Blocks field is not an array.", {
      type: typeof rawBlocks,
      homeKeys: Object.keys(home),
    });
    throw new StrapiHomeValidationError("Home API: blocks is not an array");
  }

  if (rawBlocks.length === 0) {
    logValidation("validateRaw", "Blocks array is empty (CMS has no sections).", {
      homeKeys: Object.keys(home),
    });
    throw new StrapiHomeValidationError("Home API: blocks array is empty");
  }

  const badIndex = rawBlocks.findIndex(
    (b) => !b || typeof b !== "object" || typeof b.__component !== "string" || !b.__component.length,
  );
  if (badIndex !== -1) {
    logValidation("validateRaw", "Block missing a valid __component.", {
      badIndex,
      sample: rawBlocks[badIndex],
    });
    throw new StrapiHomeValidationError(
      `Home API: invalid block at index ${badIndex} (missing __component)`,
    );
  }

  return true;
}

/**
 * @param {unknown} payload - Output of prepareHomePageData
 * @throws {Error} if nothing renderable was produced
 */
export function validatePreparedHomePagePayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    logValidation("validatePrepared", "Prepared payload is not an object.");
    throw new StrapiHomeValidationError("Home prepare: invalid payload");
  }

  const hasBlocks = Array.isArray(payload.blocks) && payload.blocks.length > 0;
  const hasHero = Array.isArray(payload.heroSlides) && payload.heroSlides.length > 0;
  if (!hasBlocks && !hasHero) {
    logValidation(
      "validatePrepared",
      "No renderable hero or blocks after mapping (check Strapi shape vs prepareHomePageData).",
      {
        blockCount: Array.isArray(payload.blocks) ? payload.blocks.length : "n/a",
        heroSlideCount: Array.isArray(payload.heroSlides) ? payload.heroSlides.length : "n/a",
      },
    );
    throw new StrapiHomeValidationError("Home prepare: nothing renderable after mapping");
  }

  return true;
}
