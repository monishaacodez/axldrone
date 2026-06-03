"use strict";

/**
 * One-time: move legacy SEO component `slug` values into `canonical_url`.
 * Safe if only `canonicalURL` exists (no-op).
 *
 * Run from Strapi root: node scripts/migrate-seo-slug-to-canonical-url.js
 */

const path = require("path");

async function main() {
  const { createStrapi, compileStrapi } = require("@strapi/strapi");

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  await app.start();

  const knex = app.db.connection;
  const table = "components_shared_seos";

  const hasTable = await knex.schema.hasTable(table);
  if (!hasTable) {
    console.log(`Table ${table} not found — nothing to migrate.`);
    await app.destroy();
    process.exit(0);
  }

  const hasSlug = await knex.schema.hasColumn(table, "slug");
  const hasCanonical = await knex.schema.hasColumn(table, "canonical_url");

  if (!hasSlug) {
    console.log("No slug column on SEO component — already using canonicalURL.");
    await app.destroy();
    process.exit(0);
  }

  if (hasCanonical) {
    const updated = await knex(table)
      .whereNotNull("slug")
      .andWhere((qb) => {
        qb.whereNull("canonical_url").orWhere("canonical_url", "");
      })
      .update({
        canonical_url: knex.ref("slug"),
      });
    console.log(`Copied slug → canonical_url for ${updated} row(s).`);
  }

  await knex.schema.table(table, (t) => {
    t.dropColumn("slug");
  });
  console.log("Dropped slug column from components_shared_seos.");

  await app.destroy();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
