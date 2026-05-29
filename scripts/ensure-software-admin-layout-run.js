'use strict';

/**
 * One-off: backfill Software slugs + reset Content Manager layout so slug is visible.
 *   npm run fix:software:slug
 */

const { ensureSoftwareAdminLayoutAndSlugs } = require('./ensure-software-admin-layout');

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    console.log('Software: ensure slug field + backfill slugs');
    await ensureSoftwareAdminLayoutAndSlugs(app);
    console.log('Done. Restart Strapi develop, then open Content Manager → Software.');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
