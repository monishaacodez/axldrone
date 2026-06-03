"use strict";

/**
 * Drops legacy `slug` column on components_shared_seos after copying to canonical_url.
 * @param {import('@strapi/strapi').Core.Strapi} strapi
 */
async function migrateSeoSlugColumnOnBoot(strapi) {
  const knex = strapi.db.connection;
  const table = "components_shared_seos";

  const hasTable = await knex.schema.hasTable(table);
  if (!hasTable) return;

  const hasSlug = await knex.schema.hasColumn(table, "slug");
  if (!hasSlug) return;

  const hasCanonical = await knex.schema.hasColumn(table, "canonical_url");
  if (hasCanonical) {
    const updated = await knex(table)
      .whereNotNull("slug")
      .andWhere((qb) => {
        qb.whereNull("canonical_url").orWhere("canonical_url", "");
      })
      .update({ canonical_url: knex.ref("slug") });
    if (updated) {
      strapi.log.info(
        `SEO component: copied slug → canonical_url for ${updated} row(s).`,
      );
    }
  }

  await knex.schema.table(table, (t) => {
    t.dropColumn("slug");
  });
  strapi.log.info(
    "SEO component: dropped legacy slug column (admin label is Canonical URL).",
  );
}

module.exports = { migrateSeoSlugColumnOnBoot };
