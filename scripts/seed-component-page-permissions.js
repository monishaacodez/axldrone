'use strict';

/**
 * Grants public role GET access to component-pages (safe to run on existing DB).
 * Run from repo root: cd axldrone && npm run seed:component-page:permissions
 */

async function ensurePublicComponentPagePermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) return;

  const actions = ['find', 'findOne'];
  for (const action of actions) {
    const actionName = `api::component-page.component-page.${action}`;
    const existing = await strapi.query('plugin::users-permissions.permission').findOne({
      where: { action: actionName, role: publicRole.id },
    });
    if (existing) continue;
    await strapi.query('plugin::users-permissions.permission').create({
      data: {
        action: actionName,
        role: publicRole.id,
      },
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
    console.log('Public permissions for api::component-page.component-page ensured.');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
