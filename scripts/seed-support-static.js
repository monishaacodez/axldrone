'use strict';

/**
 * Seeds Support single type + Support products from frontend static data.
 * Run: cd axldrone && npm run seed:support:static
 */

const DEFAULT_DOWNLOADS = [
  {
    title: 'User Manual',
    description:
      'Download the complete guide to set up, operate, and maintain your drone safely and efficiently.',
    externalLink: '/documents/dummy.pdf',
  },
  {
    title: 'Refund & Return Policy',
    description:
      'Understand our return process, eligibility criteria, and timelines for refunds or replacements.',
    externalLink: '/documents/dummy.pdf',
  },
  {
    title: 'Product Registration',
    description:
      'Register your products to activate warranty, receive updates, and access dedicated support.',
    externalLink: '/documents/dummy.pdf',
  },
];

const TABS = [
  { categoryKey: 'drones', label: 'Drones' },
  { categoryKey: 'batteries', label: 'Batteries' },
  { categoryKey: 'electronics', label: 'Electronics' },
  { categoryKey: 'power-systems', label: 'Power Systems' },
];

const ITEMS_BY_TAB = {
  drones: [
    {
      slug: 'peregrine',
      title: 'axl Peregrine',
      cardDescription:
        'Compact drone designed for surveillance and mapping operations',
      detailDescription:
        'axl Peregrine is a high-performance autonomous drone built for surveillance, mapping, and critical operations, combining long flight time, advanced cameras, and robust carbon-fiber construction.',
      backgroundWord: 'PEREGRINE',
    },
    {
      slug: 'axl-30',
      title: 'axl 30',
      cardDescription: 'Modular quadcopter frame for hobbyists and developers',
      detailDescription:
        'axl 30 is a modular quadcopter platform designed for developers and enthusiasts who want a flexible frame for custom builds and experimentation.',
      backgroundWord: 'AXL 30',
    },
    {
      slug: 'axl-30l',
      title: 'axl 30L',
      cardDescription:
        'Foldable drone kit with motors, ESCs, and propellers included',
      detailDescription:
        'axl 30L is a foldable drone kit that includes motors, ESCs, and propellers, making it easier to deploy and transport in the field.',
      backgroundWord: 'AXL 30L',
    },
    {
      slug: 'axl-30xl',
      title: 'axl 30XL',
      cardDescription:
        'Complete drone system with flight controller and propulsion setup',
      detailDescription:
        'axl 30XL is a complete drone system with flight controller and propulsion setup, ready for advanced operational missions.',
      backgroundWord: 'AXL 30XL',
    },
  ],
  batteries: [
    {
      slug: 'battery-pack-a',
      title: 'High-Capacity Battery Pack',
      cardDescription: 'Long-endurance power module for extended flight missions',
      detailDescription:
        'High-Capacity Battery Pack delivers extended flight endurance for demanding surveillance and mapping missions.',
      backgroundWord: 'BATTERY',
    },
    {
      slug: 'battery-pack-b',
      title: 'Smart Battery Module',
      cardDescription: 'Integrated BMS with real-time health and charge monitoring',
      detailDescription:
        'Smart Battery Module includes integrated battery management with real-time health and charge monitoring for safer operations.',
      backgroundWord: 'BATTERY',
    },
  ],
  electronics: [
    {
      slug: 'flight-controller',
      title: 'Flight Controller',
      cardDescription: 'Advanced autopilot electronics for stable, precise control',
      detailDescription:
        'Flight Controller provides advanced autopilot electronics for stable, precise control in complex flight environments.',
      backgroundWord: 'FLIGHT',
    },
    {
      slug: 'esc-module',
      title: 'ESC Module',
      cardDescription: 'High-efficiency electronic speed controllers for propulsion',
      detailDescription:
        'ESC Module offers high-efficiency electronic speed controllers optimized for reliable propulsion performance.',
      backgroundWord: 'ESC',
    },
  ],
  'power-systems': [
    {
      slug: 'power-distribution',
      title: 'Power Distribution Unit',
      cardDescription: 'Reliable power routing for avionics and payload systems',
      detailDescription:
        'Power Distribution Unit ensures reliable power routing for avionics and payload systems across your drone platform.',
      backgroundWord: 'POWER',
    },
    {
      slug: 'charging-station',
      title: 'Charging Station',
      cardDescription: 'Field-ready charging infrastructure for drone fleets',
      detailDescription:
        'Charging Station provides field-ready charging infrastructure designed for drone fleet operations.',
      backgroundWord: 'CHARGE',
    },
  ],
};

const LISTING_CTA = {
  titleLine1: 'Ready To Get Started ',
  titleLine2: 'With Axldrone',
  description: 'Our team is ready to help you. Get in touch with us now!',
  button: {
    text: 'Request a Quote',
    link: '#',
    openInNewTab: false,
  },
};

function buildDetailPage(item) {
  return {
    showBackLink: true,
    backLinkText: 'Back to listing',
    backLinkHref: '/support',
    heroTitle: 'Support',
    heroSubtitle:
      'Find the right components, systems, and solutions to power your drone operations.',
    showcaseTitle: item.title,
    showcaseDescription: item.detailDescription,
    backgroundWord: item.backgroundWord,
    showcaseImageAlt: item.title,
    downloads: DEFAULT_DOWNLOADS,
    ctaBanner: LISTING_CTA,
  };
}

function buildCatalogProducts() {
  const products = [];
  for (const [categoryKey, items] of Object.entries(ITEMS_BY_TAB)) {
    for (const item of items) {
      products.push({
        categoryKey,
        title: item.title,
        slug: item.slug,
        cardDescription: item.cardDescription,
        cardImageAlt: item.title,
        downloadButtonLabel: 'Download',
        detailPage: buildDetailPage(item),
      });
    }
  }
  return products;
}

function buildSupportSinglePayload() {
  return {
    title: 'Support',
    downloadModal: {
      panelHeading: "We're Here to Help!",
      panelText:
        'Whether you need technical assistance, rental, support, or service-related help, our team is ready to assist you.',
      panelLogoAlt: 'axldrone',
      formHeading: 'Enter Your Information',
      formIntro:
        'Fill out the form and our support team will get back to you shortly.',
      nameLabel: 'Name',
      emailLabel: 'Email*',
      mobileLabel: 'Mobile',
      submitButtonText: 'Verify',
    },
    Blocks: [
      {
        __component: 'blocks.support-hero',
        title: 'Support',
        subtitle:
          'Find the right components, systems, and solutions to power your drone operations.',
        imageAlt: '',
        showBackLink: false,
        backLinkText: 'Back to listing',
        backLinkHref: '/support',
      },
      {
        __component: 'blocks.support-catalog',
        sectionNote: 'Tabs + product cards (each card includes a Detail page section)',
        categories: TABS,
        products: buildCatalogProducts(),
      },
      {
        __component: 'product.cta-banner-block',
        ...LISTING_CTA,
      },
    ],
  };
}

function buildSupportItemPayload(item, categoryKey) {
  return {
    title: item.title,
    slug: item.slug,
    categoryKey,
    cardDescription: item.cardDescription,
    cardImageAlt: item.title,
    Blocks: [
      {
        __component: 'blocks.support-hero',
        title: 'Support',
        subtitle:
          'Find the right components, systems, and solutions to power your drone operations.',
        showBackLink: true,
        backLinkText: 'Back to listing',
        backLinkHref: '/support',
      },
      {
        __component: 'blocks.support-product-showcase',
        title: item.title,
        description: item.detailDescription,
        backgroundWord: item.backgroundWord,
        imageAlt: item.title,
      },
      {
        __component: 'blocks.support-resources-section',
        items: DEFAULT_DOWNLOADS,
      },
      {
        __component: 'product.cta-banner-block',
        titleLine1: 'Ready To Get Started ',
        titleLine2: 'With Axldrone',
        description: 'Our team is ready to help you. Get in touch with us now!',
        button: {
          text: 'Request a Quote',
          link: '#',
          openInNewTab: false,
        },
      },
    ],
  };
}

async function upsertSupportSingle(strapi, data) {
  const uid = 'api::support.support';
  const existing = await strapi.db.query(uid).findOne({ where: {} });
  if (existing?.documentId) {
    await strapi.documents(uid).update({
      documentId: existing.documentId,
      data,
      status: 'published',
    });
    return existing.documentId;
  }
  const created = await strapi.documents(uid).create({
    data,
    status: 'published',
  });
  return created.documentId;
}

async function upsertSupportItem(strapi, data) {
  const uid = 'api::support-item.support-item';
  const slug = data.slug;
  const rows = await strapi.db.query(uid).findMany({ where: { slug } });
  const row = rows[0];
  if (row?.documentId) {
    await strapi.documents(uid).update({
      documentId: row.documentId,
      data,
      status: 'published',
    });
    return row.documentId;
  }
  const created = await strapi.documents(uid).create({
    data,
    status: 'published',
  });
  return created.documentId;
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    console.log('Seeding Support single type…');
    await upsertSupportSingle(app, buildSupportSinglePayload());

    let count = 0;
    for (const [categoryKey, items] of Object.entries(ITEMS_BY_TAB)) {
      for (const item of items) {
        await upsertSupportItem(app, buildSupportItemPayload(item, categoryKey));
        count += 1;
        console.log(`  • ${item.slug} (${categoryKey})`);
      }
    }
    console.log(
      `Done. Published Support page with ${buildCatalogProducts().length} catalog products (+ ${count} legacy Support product entries).`,
    );
    console.log('Run: npm run seed:support:permissions — then restart Strapi develop.');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
