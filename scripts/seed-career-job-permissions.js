'use strict';

/**
 * Public GET access for Career Job collection.
 * Run: cd axldrone && npm run seed:career:permissions
 */

async function ensurePublicCareerJobPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) {
    console.warn('Public role not found.');
    return;
  }

  const targets = [['api::career-job.career-job', ['find', 'findOne']]];

  for (const [uid, actions] of targets) {
    for (const action of actions) {
      const actionName = `${uid}.${action}`;
      const existing = await strapi.query('plugin::users-permissions.permission').findOne({
        where: { action: actionName, role: publicRole.id },
      });
      if (existing) continue;
      await strapi.query('plugin::users-permissions.permission').create({
        data: { action: actionName, role: publicRole.id },
      });
      console.log(`Created permission: ${actionName}`);
    }
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';
  try {
    await ensurePublicCareerJobPermissions(app);
    console.log('Career Job API public permissions ensured.');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
