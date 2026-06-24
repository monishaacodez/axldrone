import { cache } from "react";
import { getSoftwareData } from "./getSoftwareData";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { logSoftwareCmsPipelineError } from "./softwarePageApiLog";

/**
 * Software document for `generateMetadata` — does not throw; returns `{}` on failure.
 */
/**
 * @param {string} slug
 */
export const getSoftwareForMetadata = cache(async (slug) => {
  try {
    const json = await getSoftwareData(slug);
    const doc = unwrapStrapiDataDocument(json);
    return doc && typeof doc === "object" ? doc : {};
  } catch (err) {
    logSoftwareCmsPipelineError("getSoftwareForMetadata", err, {
      hint: "Metadata will use site defaults.",
    });
    return {};
  }
});
