import { cache } from "react";
import { getSoftwareData } from "./getSoftwareData";
import {
  validatePreparedSoftwarePagePayload,
  validateRawStrapiSoftwareResponse,
} from "./softwareApiValidation";
import { logSoftwareCmsPipelineError } from "./softwarePageApiLog";
import { prepareSoftwarePageData } from "./prepareSoftwarePageData";

/**
 * Software page: fetch Strapi → validate → map → validate. No static fallback when CMS fails.
 */
/**
 * @param {string} slug - Software collection entry slug (URL: `/software/{slug}`).
 */
export const loadSoftwarePagePayload = cache(async (slug) => {
  const json = await getSoftwareData(slug);

  try {
    validateRawStrapiSoftwareResponse(json);
  } catch (err) {
    logSoftwareCmsPipelineError("validateRawStrapiSoftwareResponse", err, {
      hint: "Strapi `/api/softwares` JSON failed schema checks.",
    });
    throw err;
  }

  let payload;
  try {
    payload = prepareSoftwarePageData(json);
  } catch (err) {
    logSoftwareCmsPipelineError("prepareSoftwarePageData", err, {
      hint: "Mapping Strapi Software response failed.",
    });
    throw err;
  }

  try {
    validatePreparedSoftwarePagePayload(payload);
  } catch (err) {
    logSoftwareCmsPipelineError("validatePreparedSoftwarePagePayload", err, {
      hint: "Prepared Software payload had no renderable blocks.",
    });
    throw err;
  }

  return payload;
});
