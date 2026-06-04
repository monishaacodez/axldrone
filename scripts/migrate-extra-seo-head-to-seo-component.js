"use strict";

/**
 * Copies legacy root `extraSeoHead` into the shared SEO component when empty.
 *
 * Run from Strapi root: npm run migrate:seo:extra-head
 */

const TYPES = [
  { uid: "api::rent-a-drone.rent-a-drone", single: true },
  { uid: "api::home.home", single: true },
  { uid: "api::contact.contact", single: true },
  { uid: "api::career.career", single: true },
  { uid: "api::blog-listing.blog-listing", single: true },
  { uid: "api::news-listing.news-listing", single: true },
  { uid: "api::case.case", single: true },
  { uid: "api::about.about", single: false },
  { uid: "api::team.team", single: true },
  { uid: "api::support.support", single: true },
  { uid: "api::software.software", single: false },
  { uid: "api::product.product", single: false },
  { uid: "api::component-page.component-page", single: false },
  { uid: "api::industry.industry", single: false },
  { uid: "api::partner.partner", single: true },
  { uid: "api::blog-detail.blog-detail", single: false },
  { uid: "api::news-detail.news-detail", single: false },
  { uid: "api::case-study-detail.case-study-detail", single: false },
  { uid: "api::career-job.career-job", single: false },
];

async function migrateDoc(strapi, uid, doc) {
  const root =
    typeof doc.extraSeoHead === "string" ? doc.extraSeoHead.trim() : "";
  if (!root) return false;

  const seo =
    doc.seo && typeof doc.seo === "object"
      ? { .../** @type {Record<string, unknown>} */ (doc.seo) }
      : {};
  const inSeo =
    typeof seo.extraSeoHead === "string" ? seo.extraSeoHead.trim() : "";
  if (inSeo) return false;

  seo.extraSeoHead = root;
  const documentId = doc.documentId;
  if (!documentId) return false;

  await strapi.documents(uid).update({
    documentId,
    data: { seo },
    status: doc.publishedAt ? "published" : "draft",
  });
  return true;
}

async function main() {
  const { createStrapi, compileStrapi } = require("@strapi/strapi");
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  await app.start();

  let moved = 0;

  for (const { uid, single } of TYPES) {
    try {
      if (single) {
        const doc = await app.documents(uid).findFirst({ status: "draft" });
        if (doc && (await migrateDoc(app, uid, doc))) {
          moved += 1;
          console.log(`Migrated extraSeoHead on ${uid} (draft).`);
        }
        if (doc?.publishedAt) {
          const pub = await app.documents(uid).findFirst({ status: "published" });
          if (pub && (await migrateDoc(app, uid, pub))) {
            moved += 1;
            console.log(`Migrated extraSeoHead on ${uid} (published).`);
          }
        }
        continue;
      }

      const docs = await app.documents(uid).findMany({ status: "draft" });
      for (const doc of docs) {
        if (await migrateDoc(app, uid, doc)) {
          moved += 1;
          console.log(`Migrated extraSeoHead on ${uid} ${doc.documentId}.`);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`Skip ${uid}: ${msg}`);
    }
  }

  console.log(`Done. Updated ${moved} document(s).`);
  await app.destroy();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
