'use strict';

/**
 * Public GET for Contact page + POST for Contact Inquiry submissions.
 * Run: cd axldrone && npm run seed:contact:permissions
 */

async function ensurePublicPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) {
    console.warn('Public role not found.');
    return;
  }

  const targets = [
    ['api::contact.contact', ['find']],
    ['api::contact-inquiry.contact-inquiry', ['create']],
    ['api::request-quote-inquiry.request-quote-inquiry', ['create']],
    ['api::career-application.career-application', ['create']],
    ['api::support-download-inquiry.support-download-inquiry', ['create']],
    ['plugin::upload.content-api', ['upload']],
  ];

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
    await ensurePublicPermissions(app);
    console.log('Contact and form submission API public permissions ensured.');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
