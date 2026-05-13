'use strict';

const { oneviewComponentPagePayload } = require('./lib/oneview-component-page-payload');

/**
 * Creates or updates the default axl OneView component page (slug `component`).
 * Text matches the legacy hardcoded page; media is omitted for manual upload in Strapi.
 *
 * Run: cd axldrone && npm run seed:component-page:oneview
 * Overwrite existing: SEED_UPDATE_EXISTING=1 npm run seed:component-page:oneview
 */

async function ensurePublicComponentPagePermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) return;
  for (const action of ['find', 'findOne']) {
    const actionName = `api::component-page.component-page.${action}`;
    const existing = await strapi.query('plugin::users-permissions.permission').findOne({
      where: { action: actionName, role: publicRole.id },
    });
    if (existing) continue;
    await strapi.query('plugin::users-permissions.permission').create({
      data: { action: actionName, role: publicRole.id },
    });
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await ensurePublicComponentPagePermissions(app);

    const data = oneviewComponentPagePayload();
    const existing = await app.db.query('api::component-page.component-page').findOne({
      where: { slug: 'component' },
    });

    const updateExisting = process.env.SEED_UPDATE_EXISTING === '1';

    if (existing && !updateExisting) {
      console.log(
        'Component page slug "component" already exists; skipping. Re-run with SEED_UPDATE_EXISTING=1 to replace content.'
      );
      process.exit(0);
      return;
    }

    if (existing && updateExisting && existing.documentId) {
      await app.documents('api::component-page.component-page').update({
        documentId: existing.documentId,
        data,
        status: 'published',
      });
      console.log('Updated published component-page: component → /component/component/');
    } else {
      await app.documents('api::component-page.component-page').create({
        data,
        status: 'published',
      });
      console.log('Created published component-page: component → /component/component/');
    }
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
