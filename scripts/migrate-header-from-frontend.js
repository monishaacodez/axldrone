'use strict';

/**
 * Migrates hardcoded frontend header nav/actions into Strapi Global.headerMenu/headerUtilityButtons.
 *
 * Safety:
 * - Backs up current Global header fields to scripts/backups/global-header-<timestamp>.json
 * - Updates ONLY headerMenu + headerUtilityButtons (all other Global data preserved)
 * - Preserves existing mega-menu teaser/promo images when present
 *
 * Run:
 *   cd axldrone && node ./scripts/migrate-header-from-frontend.js
 */

const fs = require('fs-extra');
const path = require('path');

const OUTPUT_DIR = path.resolve(__dirname, 'backups');

function hardcodedHeaderUtilityButtons() {
  return [
    {
      text: 'Shop',
      link: '#',
      variant: 'primary',
      type: 'border-btn',
      openInNewTab: false,
    },
    {
      text: 'Connect Us',
      link: '#',
      variant: 'orange-border',
      type: 'border-btn',
      openInNewTab: false,
    },
  ];
}

function makeLink(label, url, openInNewTab = false) {
  return { label, url, openInNewTab };
}

function preserveTeaserImage(existingTeasers = [], wantedTitle = '', index = 0) {
  const byTitle = existingTeasers.find(
    (t) => (t?.title || '').trim().toLowerCase() === wantedTitle.trim().toLowerCase(),
  );
  if (byTitle?.image) return byTitle.image;
  if (existingTeasers[index]?.image) return existingTeasers[index].image;
  return null;
}

function buildProductsMegaPanel(existingProductsMenuItem) {
  const existingPanel = existingProductsMenuItem?.megaPanel || {};
  const existingTeasers = Array.isArray(existingPanel.productTeasers)
    ? existingPanel.productTeasers
    : [];

  return {
    productTeasers: [
      {
        title: 'axl Peregrine',
        subtitle: 'Sky’s Most Advanced Performer',
        link: '/products/axl-peregrine',
        ...(preserveTeaserImage(existingTeasers, 'axl Peregrine', 0)
          ? { image: preserveTeaserImage(existingTeasers, 'axl Peregrine', 0) }
          : {}),
      },
      {
        title: 'F400',
        subtitle: 'Quiet Strength. Relentless Performance',
        link: '/products/axl-peregrine',
        ...(preserveTeaserImage(existingTeasers, 'F400', 1)
          ? { image: preserveTeaserImage(existingTeasers, 'F400', 1) }
          : {}),
      },
      {
        title: 'axl 30',
        subtitle: 'Designed for Adventurers. Built by You',
        link: '/products/axl-peregrine',
        ...(preserveTeaserImage(existingTeasers, 'axl 30', 2)
          ? { image: preserveTeaserImage(existingTeasers, 'axl 30', 2) }
          : {}),
      },
    ],
    linkColumnsLeft: [
      {
        columnTitle: 'Components',
        links: [
          makeLink('Carrier Board', '/components/carrier-board'),
          makeLink('Power Distribution Boards', '/components/power-distribution'),
          makeLink('GPS', '/components/gps'),
          makeLink('Remote Controls', '/components/remote-controls'),
          makeLink('AXL Everfly', '/components/remote-controls'),
        ],
      },
    ],
    linkColumnsRight: [
      {
        columnTitle: 'Software',
        links: [
          makeLink('Aakash platform', '/software/aakash'),
          makeLink('Viman app', '/software/viman'),
        ],
      },
      {
        columnTitle: '',
        links: [
          makeLink('Drone Kits', '/kits'),
          makeLink('Build Your Drone', '/kits/build'),
          makeLink('Rent a Drone', '/kits/rent'),
        ],
      },
    ],
    ...(existingPanel?.promoImage ? { promoImage: existingPanel.promoImage } : {}),
    promoButton: {
      text: 'Request a Quote',
      link: '#',
      variant: 'white-filled',
      type: 'filled-btn',
      openInNewTab: false,
    },
  };
}

function buildHeaderMenu(existingGlobal) {
  const existingMenu = Array.isArray(existingGlobal?.headerMenu) ? existingGlobal.headerMenu : [];
  const existingProducts = existingMenu.find((m) => (m?.label || '').toLowerCase() === 'products');

  return [
    {
      label: 'Home',
      url: '/',
      openInNewTab: false,
      menuType: 'simple_link',
      children: [],
    },
    {
      label: 'About',
      url: '#about',
      openInNewTab: false,
      menuType: 'simple_link',
      children: [],
    },
    {
      label: 'Products',
      url: '#',
      openInNewTab: false,
      menuType: 'mega',
      children: [],
      megaPanel: buildProductsMegaPanel(existingProducts),
    },
    {
      label: 'Industries',
      url: '#',
      openInNewTab: false,
      menuType: 'dropdown',
      children: [
        makeLink('Agriculture', '#'),
        makeLink('Surveillance', '#'),
        makeLink('Logistics', '#'),
      ],
    },
    {
      label: 'Resources',
      url: '#',
      openInNewTab: false,
      menuType: 'dropdown',
      children: [
        makeLink('Blog', '#'),
        makeLink('Case Studies', '#'),
        makeLink('Documentation', '#'),
      ],
    },
  ];
}

async function backupHeader(existingGlobal) {
  await fs.ensureDir(OUTPUT_DIR);
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(OUTPUT_DIR, `global-header-${stamp}.json`);
  const payload = {
    savedAt: new Date().toISOString(),
    documentId: existingGlobal?.documentId || null,
    headerLogo: existingGlobal?.headerLogo || null,
    headerMenu: existingGlobal?.headerMenu || [],
    headerUtilityButtons: existingGlobal?.headerUtilityButtons || [],
  };
  await fs.writeJson(file, payload, { spaces: 2 });
  return file;
}

async function migrateHeader(strapi) {
  const existingGlobal = await strapi.db.query('api::global.global').findOne({
    where: {},
    populate: {
      headerLogo: true,
      headerMenu: {
        populate: {
          children: true,
          megaPanel: {
            populate: {
              productTeasers: { populate: { image: true } },
              linkColumnsLeft: { populate: { links: true } },
              linkColumnsRight: { populate: { links: true } },
              promoImage: true,
              promoButton: true,
            },
          },
        },
      },
      headerUtilityButtons: true,
    },
  });

  if (!existingGlobal?.documentId) {
    throw new Error('Global single type not found. Create a Global entry in Strapi first.');
  }

  const backupFile = await backupHeader(existingGlobal);
  const headerMenu = buildHeaderMenu(existingGlobal);
  const headerUtilityButtons = hardcodedHeaderUtilityButtons();

  await strapi.documents('api::global.global').update({
    documentId: existingGlobal.documentId,
    data: {
      headerMenu,
      headerUtilityButtons,
    },
  });

  return { backupFile, items: headerMenu.length, utilities: headerUtilityButtons.length };
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    const result = await migrateHeader(app);
    console.log('Header migration completed.');
    console.log(`Backup: ${result.backupFile}`);
    console.log(`headerMenu items: ${result.items}, headerUtilityButtons: ${result.utilities}`);
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
