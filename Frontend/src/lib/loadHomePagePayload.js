import { cache } from "react";
import { getHomeData } from "./getHomeData";
import {
  validatePreparedHomePagePayload,
  validateRawStrapiHomeResponse,
} from "./homeApiValidation";
import { logHomeCmsPipelineError } from "./homePageApiLog";
import { prepareHomePageData } from "./prepareHomePageData";

/**
 * Homepage: fetch Strapi → validate → map → validate. All failures log `[HomePageCMS] PIPELINE_ERROR`.
 */
export const loadHomePagePayload = cache(async () => {
  const json = await getHomeData();

  try {
    validateRawStrapiHomeResponse(json);
  } catch (err) {
    logHomeCmsPipelineError("validateRawStrapiHomeResponse", err, {
      hint: "Strapi `/api/home` JSON failed schema/content checks (missing data, empty blocks, bad block shape).",
    });
    throw err;
  }

  let payload;
  try {
    payload = prepareHomePageData(json);
  } catch (err) {
    logHomeCmsPipelineError("prepareHomePageData", err, {
      hint: "Mapping Strapi response to block props failed — compare Strapi response shape to prepareHomePageData.",
    });
    throw err;
  }

  try {
    validatePreparedHomePagePayload(payload);
  } catch (err) {
    logHomeCmsPipelineError("validatePreparedHomePagePayload", err, {
      hint: "Prepared payload had no renderable blocks after mapping.",
    });
    throw err;
  }

  return payload;
});
