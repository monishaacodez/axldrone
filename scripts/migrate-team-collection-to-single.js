'use strict';

/**
 * After changing Team from collection type → single type:
 * - Keeps one published Team document (prefers published, then newest)
 * - Backfills `title` from BannerTitle when missing
 * - Ensures Public role can `find`
 *
 * Run once from axldrone (Strapi stopped recommended):
 *   npm run migrate:team:single
 */

const UID = 'api::team.team';
const DEFAULT_TITLE = 'Team';

function pickTitle(doc) {
  const title = typeof doc?.title === 'string' ? doc.title.trim() : '';
  if (title) return title;
  const bannerTitle =
    typeof doc?.BannerTitle === 'string' ? doc.BannerTitle.trim() : '';
  return bannerTitle || DEFAULT_TITLE;
}

function rowScore(row) {
  const published = row?.publishedAt ? 1 : 0;
  const updated = row?.updatedAt ? new Date(row.updatedAt).getTime() : 0;
  return published * 1e15 + updated;
}

async function ensurePublicTeamPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) {
    console.warn('Public role not found — skip permission seed.');
    return;
  }

  for (const action of ['find']) {
    const actionName = `${UID}.${action}`;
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

async function migrateTeamEntries(strapi) {
  const rows = await strapi.db.query(UID).findMany({});
  if (!rows.length) {
    console.log('No Team rows in database — create the page in Admin after restart.');
    return;
  }

  const sorted = [...rows].sort((a, b) => rowScore(b) - rowScore(a));
  const keep = sorted[0];
  const extras = sorted.slice(1);

  const keepDoc = keep.documentId
    ? await strapi.documents(UID).findOne({ documentId: keep.documentId })
    : null;
  const nextTitle = pickTitle(keepDoc || keep);

  if (!keepDoc?.title || !String(keepDoc.title).trim()) {
    await strapi.documents(UID).update({
      documentId: keep.documentId,
      data: { title: nextTitle },
      status: keepDoc?.publishedAt || keep?.publishedAt ? 'published' : 'draft',
    });
    console.log(`  • ${keep.documentId}: set title "${nextTitle}"`);
  } else {
    console.log(`  • ${keep.documentId}: kept as single Team entry (title "${keepDoc.title}")`);
  }

  for (const row of extras) {
    if (!row?.documentId) continue;
    try {
      await strapi.documents(UID).delete({ documentId: row.documentId });
      console.log(`  • removed extra Team document ${row.documentId}`);
    } catch (err) {
      console.warn(`  • failed to remove ${row.documentId}:`, err?.message || err);
    }
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';
  try {
    await migrateTeamEntries(app);
    await ensurePublicTeamPermissions(app);
    console.log('Team collection → single type migration complete.');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
