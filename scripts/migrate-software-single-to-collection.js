'use strict';

/**
 * After changing Software from single type → collection type:
 * - Backfills `slug` on existing rows (default: "software" for the main /software page)
 * - Ensures Public role can find / findOne
 *
 * Run once from axldrone (Strapi must be stopped, or run via compileStrapi like other seeds):
 *   npm run migrate:software:collection
 */

const DEFAULT_SLUG = 'software';

function slugifyTitle(title) {
  if (!title || typeof title !== 'string') return DEFAULT_SLUG;
  return (
    title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || DEFAULT_SLUG
  );
}

async function ensurePublicSoftwarePermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) {
    console.warn('Public role not found — skip permission seed.');
    return;
  }

  for (const action of ['find', 'findOne']) {
    const actionName = `api::software.software.${action}`;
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

async function migrateSoftwareEntries(strapi) {
  const uid = 'api::software.software';
  const rows = await strapi.db.query(uid).findMany({});

  if (!rows.length) {
    console.log('No Software rows in database — create one in Admin or run seed:software:static.');
    return;
  }

  console.log(`Found ${rows.length} Software row(s).`);

  for (const row of rows) {
    const documentId = row.documentId;
    if (!documentId) {
      console.warn('Skipping row without documentId:', row.id);
      continue;
    }

    const doc = await strapi.documents(uid).findOne({ documentId });
    const currentSlug =
      typeof doc?.slug === 'string' && doc.slug.trim() ? doc.slug.trim() : '';
    const nextSlug = currentSlug || slugifyTitle(doc?.title || row.title) || DEFAULT_SLUG;

    if (currentSlug === nextSlug) {
      console.log(`  • ${documentId}: slug already "${nextSlug}" (Blocks: ${Array.isArray(doc?.Blocks) ? doc.Blocks.length : '?'} components)`);
      continue;
    }

    await strapi.documents(uid).update({
      documentId,
      data: { slug: nextSlug },
      status: doc?.publishedAt ? 'published' : 'draft',
    });
    console.log(`  • ${documentId}: set slug "${nextSlug}" (preserved Blocks & SEO)`);
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    console.log('Software: single type → collection type migration');
    await migrateSoftwareEntries(app);
    await ensurePublicSoftwarePermissions(app);
    console.log('Done. Restart Strapi if it was running, then open Admin → Content Manager → Software.');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
