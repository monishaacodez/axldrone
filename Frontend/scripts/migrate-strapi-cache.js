"use strict";

const fs = require("fs");
const path = require("path");

const updates = [
  ["src/lib/fetchPartnerDocument.js", "STRAPI_TAG_PARTNER"],
  ["src/lib/fetchCareerData.js", "STRAPI_TAG_CAREER"],
  ["src/lib/fetchCareerJobs.js", "STRAPI_TAG_CAREER_JOB"],
  ["src/lib/fetchRentADroneData.js", "STRAPI_TAG_RENT"],
  ["src/lib/fetchCaseStudyDocument.js", "STRAPI_TAG_CASE_STUDY"],
  ["src/lib/fetchBlogDocument.js", "STRAPI_TAG_BLOG"],
  ["src/lib/fetchAboutData.js", "STRAPI_TAG_ABOUT"],
  ["src/lib/fetchAboutBySlug.js", "STRAPI_TAG_ABOUT"],
  ["src/lib/fetchAllAboutSlugs.js", "STRAPI_TAG_ABOUT"],
  ["src/lib/fetchPageBySlug.js", "STRAPI_TAG_PAGE"],
  ["src/lib/fetchAllPageSlugs.js", "STRAPI_TAG_PAGE"],
  ["src/lib/fetchProductDocumentBySlug.js", "STRAPI_TAG_PRODUCT"],
  ["src/lib/fetchComponentPageDocumentBySlug.js", "STRAPI_TAG_COMPONENT"],
  ["src/lib/fetchIndustryDocument.js", "STRAPI_TAG_INDUSTRY"],
  ["src/lib/fetchBlogDetailBySlug.js", "STRAPI_TAG_BLOG"],
  ["src/lib/fetchCaseStudyDetailBySlug.js", "STRAPI_TAG_CASE_STUDY"],
  ["src/lib/fetchAllPublishedBlogDetails.js", "STRAPI_TAG_BLOG"],
  ["src/lib/fetchAllPublishedCaseStudyDetails.js", "STRAPI_TAG_CASE_STUDY"],
  ["src/lib/getBlogBySlug.js", "STRAPI_TAG_BLOG"],
  ["src/lib/getCaseStudyBySlug.js", "STRAPI_TAG_CASE_STUDY"],
  ["src/lib/getComponentPageSlugs.js", "STRAPI_TAG_COMPONENT"],
  ["src/lib/getProductSlugs.js", "STRAPI_TAG_PRODUCT"],
  ["src/lib/getIndustrySlugs.js", "STRAPI_TAG_INDUSTRY"],
  ["src/lib/getSoftwareSlugs.js", "STRAPI_TAG_SOFTWARE"],
  ["src/lib/getSupportProductSlugs.js", "STRAPI_TAG_SUPPORT"],
];

const root = path.join(__dirname, "..");

for (const [rel, tag] of updates) {
  const file = path.join(root, rel);
  let s = fs.readFileSync(file, "utf8");
  if (s.includes("strapiCache")) {
    console.log("skip", rel);
    continue;
  }

  const importLine = `import { buildStrapiFetchInit, ${tag} } from "./strapiCache";`;
  const firstImport = s.match(/^import .+\n/m);
  if (firstImport) {
    const idx = s.indexOf(firstImport[0]) + firstImport[0].length;
    s = s.slice(0, idx) + importLine + "\n" + s.slice(idx);
  } else {
    s = importLine + "\n" + s;
  }

  s = s.replace(/\{ cache: "no-store" \}/g, `buildStrapiFetchInit([${tag}])`);
  s = s.replace(/\{ cache: 'no-store' \}/g, `buildStrapiFetchInit([${tag}])`);
  s = s.replace(
    /const fetchOpts = \{ cache: "no-store" \};/g,
    `const fetchOpts = buildStrapiFetchInit([${tag}]);`,
  );

  fs.writeFileSync(file, s);
  console.log("updated", rel);
}
