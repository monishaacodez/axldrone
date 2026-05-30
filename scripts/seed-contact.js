'use strict';

/**
 * Seeds Contact single type from frontend hardcoded content.
 * Run: cd axldrone && npm run seed:contact
 */

function textLine(text) {
  return { text };
}

function infoItem(itemType, title, options = {}) {
  return {
    itemType,
    title,
    lines: options.lines || [],
    linkValue: options.linkValue || '',
    linkText: options.linkText || '',
  };
}

function locationCard(title, lines) {
  return {
    title,
    lines: lines.map(textLine),
  };
}

function buildContactPayload() {
  return {
    title: 'Contact',
    notificationEmail: 'info@axldrone.com',
    Blocks: [
      {
        __component: 'contact.banner-section',
        Title: 'Contact Us',
        Description:
          "Whether you're curious or ready to deploy drones, we're here to help. Drop us your details, and we'll connect with you.",
        ImageAlt: 'Contact Axldrone',
      },
      {
        __component: 'contact.main-section',
        FormHeading: "Let's Start a Conversation",
        FormSubheading:
          'Share your details and our team will get back to you within 24 hours.',
        mapLink:
          'https://maps.google.com/?q=Kerala+Technology+Innovation+Zone+Kalamassery+Kochi',
        mapLinkText: 'View On Map',
        InfoItems: [
          infoItem('address', 'Address', {
            lines: [
              textLine('Digital Hub,'),
              textLine('Kerala Technology Innovation Zone,'),
              textLine(
                'Kinfra Hi-Tech Park Main Rd, Kalamassery, Kochi, Kerala, India'
              ),
              textLine('683503'),
            ],
          }),
          infoItem('phone', 'Phone', {
            linkValue: '+919497717654',
            linkText: '+91 94977 17654',
          }),
          infoItem('email', 'Email', {
            linkValue: 'info@axldrone.com',
            linkText: 'info@axldrone.com',
          }),
        ],
      },
      {
        __component: 'contact.locations-section',
        Locations: [
          locationCard('Headquarters', [
            'Digital Hub,',
            'Kerala Technology Innovation Zone, Kinfra Hi-Tech Park Main Rd, HMT Colony, North Kalamassery, Kalamassery, Kochi, Kerala - 683503',
            '+91 94977 17654',
            'info@axldrone.com',
          ]),
          locationCard('Manufacturing Unit', [
            'Kannambra',
            'Palakkad, Kerala',
            'India - 678686',
          ]),
          locationCard('Global Support Centre', [
            'C5 UL Cyber Park, SEZ',
            'Calicut, Kerala',
            'India - 673016',
            '+91 495 297 3774',
          ]),
          locationCard('axl Systems USA', [
            '1441 Broadway, #5',
            'New York, NY 10018',
            'United States',
            '+1 475 356 5668',
            'info@axl.systems',
          ]),
        ],
      },
    ],
  };
}

async function upsertContactSingle(strapi, data) {
  const uid = 'api::contact.contact';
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

async function ensurePublicPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) return;

  const targets = [
    ['api::contact.contact', ['find']],
    ['api::contact-inquiry.contact-inquiry', ['create']],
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
    console.log('Seeding Contact single type…');
    await upsertContactSingle(app, buildContactPayload());
    console.log('Done. Published Contact page.');
    console.log('Upload banner image in Strapi admin (Contact → Banner section).');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
