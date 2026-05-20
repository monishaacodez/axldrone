'use strict';

const UID = 'api::software.software';
const CM_STORE = 'content_manager_configuration_content_types';
const CM_KEY = 'api::software.software';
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

function layoutIncludesSlug(config) {
  const edit = config?.layouts?.edit;
  if (!Array.isArray(edit)) return false;
  for (const row of edit) {
    if (!Array.isArray(row)) continue;
    for (const cell of row) {
      if (cell?.name === 'slug') return true;
    }
  }
  return false;
}

function buildSoftwareContentManagerConfig() {
  const fieldMeta = (label, description = '') => ({
    edit: {
      label,
      description,
      placeholder: '',
      visible: true,
      editable: true,
    },
    list: { label, searchable: true, sortable: true },
  });

  return {
    uid: CM_KEY,
    settings: {
      bulkable: true,
      filterable: true,
      searchable: true,
      pageSize: 10,
      mainField: 'title',
      defaultSortBy: 'title',
      defaultSortOrder: 'ASC',
    },
    metadatas: {
      title: fieldMeta('Title', 'Page name in admin; used to generate the slug.'),
      slug: fieldMeta(
        'Slug',
        'URL slug for the site path /software/{slug}/ (e.g. aakash → /software/aakash/). Required.',
      ),
      seo: fieldMeta('SEO', 'Search and social metadata for this software page.'),
      Blocks: fieldMeta('Blocks', 'Page sections (intro, audience, features, banners, etc.).'),
      createdAt: fieldMeta('Created'),
      updatedAt: fieldMeta('Updated'),
    },
    layouts: {
      list: ['title', 'slug', 'updatedAt'],
      edit: [
        [
          { name: 'title', size: 6 },
          { name: 'slug', size: 6 },
        ],
        [{ name: 'seo', size: 12 }],
        [{ name: 'Blocks', size: 12 }],
      ],
    },
  };
}

async function backfillSoftwareSlugs(strapi) {
  const rows = await strapi.db.query(UID).findMany({});
  for (const row of rows) {
    const documentId = row.documentId;
    if (!documentId) continue;

    const doc = await strapi.documents(UID).findOne({ documentId });
    const current = typeof doc?.slug === 'string' ? doc.slug.trim() : '';
    if (current) continue;

    const nextSlug = slugifyTitle(doc?.title || row.title) || DEFAULT_SLUG;
    await strapi.documents(UID).update({
      documentId,
      data: { slug: nextSlug },
      status: doc?.publishedAt ? 'published' : 'draft',
    });
    strapi.log.info(`Software: backfilled slug "${nextSlug}" for ${documentId}`);
  }
}

async function ensureSoftwareContentManagerLayout(strapi) {
  let existing = null;
  try {
    existing = await strapi.store.get({ type: 'plugin', name: CM_STORE, key: CM_KEY });
  } catch {
    existing = null;
  }

  if (!layoutIncludesSlug(existing)) {
    await strapi.store.set({
      type: 'plugin',
      name: CM_STORE,
      key: CM_KEY,
      value: buildSoftwareContentManagerConfig(),
    });
    strapi.log.info('Software: content-manager edit layout updated (slug field visible).');
  }
}

/**
 * Ensures slug field is visible in Admin and all entries have a slug value.
 * @param {import('@strapi/strapi').Core.Strapi} strapi
 */
async function ensureSoftwareAdminLayoutAndSlugs(strapi) {
  await backfillSoftwareSlugs(strapi);
  await ensureSoftwareContentManagerLayout(strapi);
}

module.exports = {
  ensureSoftwareAdminLayoutAndSlugs,
  buildSoftwareContentManagerConfig,
};
