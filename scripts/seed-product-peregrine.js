'use strict';

const { peregrineProductPayload } = require('./lib/peregrine-product-payload');

/**
 * Creates the initial Peregrine product from legacy frontend literals.
 * Media library fields are omitted; image paths use *Url strings under Next `public/`.
 *
 * Run: cd axldrone && npm run seed:product:peregrine
 */

async function ensurePublicProductPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) return;

  const actions = ['find', 'findOne'];
  for (const action of actions) {
    const actionName = `api::product.product.${action}`;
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
    await ensurePublicProductPermissions(app);

    const existing = await app.db.query('api::product.product').findOne({
      where: { slug: 'peregrine' },
    });

    if (existing) {
      console.log('Product with slug "peregrine" already exists; skipping create.');
      process.exit(0);
      return;
    }

    const data = peregrineProductPayload();
    await app.documents('api::product.product').create({
      data,
      status: 'published',
    });

    console.log('Created published product: peregrine');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
