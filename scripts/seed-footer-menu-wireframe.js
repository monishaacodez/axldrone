'use strict';

/**
 * Writes only Global.footerColumns from the site wireframe menu (image spec).
 * Other Global fields (header, SEO, footer middle/bottom, logos, etc.) are NOT sent — Strapi keeps them.
 *
 * Run from Strapi root: npm run seed:footer:menu
 *
 * Adjust `url` values from "#" to real routes when pages exist.
 */

function L(label, url = '#') {
  return { label, url, openInNewTab: false };
}

/** @param {string} heading @param {{ isLink?: boolean, slug?: string, headingUrl?: string, links?: ReturnType<L>[] }} [opts] */
function col(heading, opts = {}) {
  const { isLink = false, slug = '', headingUrl = '', links = [] } = opts;
  /** @type {Record<string, unknown>} */
  const row = { heading, isLink, links };
  if (slug) row.slug = slug;
  if (headingUrl) row.headingUrl = headingUrl;
  return row;
}

const FOOTER_COLUMNS = [
  col('HOME', { isLink: true, headingUrl: '/' }),
  col('SHOP', { isLink: true, headingUrl: '/shop' }),
  col('CONTACT', { isLink: true, headingUrl: '/contact' }),
  col('ABOUT', {
    isLink: false,
    links: [
      L('Overview', '/about'),
      L('Careers', '/about/careers'),
      L('Leadership', '/about/leadership'),
      L('Partners', '/about/partners'),
      L('Resellers', '/about/resellers'),
    ],
  }),

  col('DRONES', {
    isLink: false,
    links: [L('axl Peregrine', '/products/peregrine/'), L('F400', '/products/f400/')],
  }),
  col('COMPONENTS', {
    isLink: false,
    links: [
      L('Carrier Board', '#'),
      L('Power Distribution Boards', '#'),
      L('GPS', '#'),
      L('Remote Controls', '#'),
      L('AAXL Everfly', '#'),
    ],
  }),

  col('SOFTWARE', {
    isLink: false,
    links: [L('Aakash platform', '#'), L('Viman app', '#')],
  }),
  col('DRONE KITS', { isLink: true, headingUrl: '/drone-kits' }),

  col('BUILD YOUR DRONE', { isLink: true, headingUrl: '/build-your-drone' }),
  col('RENT A DRONE', { isLink: true, headingUrl: '/rent-a-drone' }),

  col('SOLUTIONS', {
    isLink: false,
    links: [
      L('Defence & Law Enforcement', '#'),
      L('Border Patrol & Security', '#'),
      L('Disaster & Rescue Management', '#'),
      L('Search & Rescue Operations', '#'),
      L('Medical & Commercial Delivery', '#'),
      L('Field Survey', '#'),
      L('Aerial Photography', '#'),
      L('Survey & Mapping', '#'),
      L('Agriculture', '#'),
    ],
  }),
  col('INSIGHTS', {
    isLink: false,
    links: [
      L('Blogs', '/blog'),
      L('Case Studies', '#'),
      L('Press Room', '#'),
      L('Media', '#'),
      L('Support', '/support'),
    ],
  }),
];

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    const existing = await app.db.query('api::global.global').findOne({ where: {} });
    if (!existing?.documentId) {
      console.error('Global entry not found. Create Global in Strapi admin first.');
      process.exit(1);
      return;
    }

    await app.documents('api::global.global').update({
      documentId: existing.documentId,
      data: { footerColumns: FOOTER_COLUMNS },
    });

    console.log('Updated Global.footerColumns only (other Global fields unchanged).');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
