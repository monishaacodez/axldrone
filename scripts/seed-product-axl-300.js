'use strict';

const { axl300ProductPayload } = require('./lib/peregrine-product-payload');

/**
 * Published product slug `axl-300` with the same sections as the Peregrine demo (AXL 300 copy).
 * Set SEED_UPDATE_EXISTING=1 to overwrite an existing `axl-300` entry (local dev).
 *
 * Run: cd axldrone && npm run seed:product:axl-300
 */

async function ensurePublicProductPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) return;
  for (const action of ['find', 'findOne']) {
    const actionName = `api::product.product.${action}`;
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
    await ensurePublicProductPermissions(app);

    const data = axl300ProductPayload();
    const existing = await app.db.query('api::product.product').findOne({
      where: { slug: 'axl-300' },
    });

    const updateExisting = process.env.SEED_UPDATE_EXISTING === '1';

    if (existing && !updateExisting) {
      console.log(
        'Product slug "axl-300" already exists; skipping. Re-run with SEED_UPDATE_EXISTING=1 to replace content.'
      );
      process.exit(0);
      return;
    }

    if (existing && updateExisting && existing.documentId) {
      await app.documents('api::product.product').update({
        documentId: existing.documentId,
        data,
        status: 'published',
      });
      console.log('Updated published product: axl-300');
    } else {
      await app.documents('api::product.product').create({
        data,
        status: 'published',
      });
      console.log('Created published product: axl-300 → http://localhost:3000/products/axl-300/');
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
