'use strict';

/**
 * Seeds Rent a Drone single type (text + structure; upload images in Strapi admin).
 * Run: cd axldrone && npm run seed:rent-a-drone
 */

function introButton(text, link) {
  return { text, link };
}

function bentoSlot(layoutSlot, imageAlt, cta = null) {
  if (cta) {
    return {
      layoutSlot,
      title: cta.title,
      description: cta.description,
    };
  }
  return { layoutSlot, imageAlt };
}

function buildRentADronePayload() {
  return {
    title: 'Rent a Drone',
    Blocks: [
      {
        __component: 'rent-drone.intro-section',
        Heading: 'Advanced Drone Rental Solutions\nFor Enterprise Operations',
        Description:
          'Rent advanced drones for surveying, mapping, inspection, surveillance, agriculture,\nand industrial operations with flexible deployment options.',
        Actions: [introButton('Request a Demo', '#request-demo')],
        BentoItems: [
          bentoSlot('slot_1', 'Drone pilots on field'),
          bentoSlot('slot_2', 'Drone in flight over mountains'),
          bentoSlot('slot_3', 'Drone surveying landscape'),
          bentoSlot('slot_4', 'Drone operator monitoring'),
          bentoSlot('slot_5', 'Agricultural drone operation'),
          bentoSlot('slot_cta', null, {
            title: 'Rent. Deploy. Deliver.',
            description:
              'Access advanced drone technology with expert support and flexible deployment solutions for seamless project execution.',
          }),
          bentoSlot('slot_6', 'Indoor drone test'),
          bentoSlot('slot_7', 'Aerial shoreline view'),
          bentoSlot('slot_8', 'Sunset drone panorama'),
        ],
      },
      {
        __component: 'rent-drone.split-reveal-block',
        TextBefore:
          "AXLDrone's Rent a Drone program gives you access to professional-grade drones without the cost of ownership.",
        Highlight:
          'Whether for aerial filming, inspections, agriculture, or testing before',
        TextAfter:
          'purchase, our fleet is ready for your mission with flexible and hassle-free rental plans.',
        showHeading: false,
      },
      {
        __component: 'rent-drone.services-section',
        Items: [
          {
            itemKey: 'aerial-photography',
            title: 'Aerial Photography',
            description:
              'Capture stunning aerial visuals and cinematic perspectives with high-performance drone solutions.',
            link: '/industry',
          },
          {
            itemKey: 'surveys',
            title: 'Surveys',
            description:
              'Deliver accurate mapping, terrain analysis, and data collection for smarter project decisions.',
            link: '/industry',
          },
          {
            itemKey: 'surveillance',
            title: 'Surveillance',
            description:
              'Enhance monitoring and security operations with reliable real-time aerial intelligence.',
            link: '/industry',
          },
          {
            itemKey: 'agriculture',
            title: 'Agriculture',
            description:
              'Optimize crop monitoring, spraying, and field management with precision drone technology.',
            link: '/industry',
          },
        ],
      },
      {
        __component: 'rent-drone.text-block-section',
        Heading: 'No Ownership. No Barriers. Just Lift-Off.',
        Paragraphs: [
          { text: "axldrone's Rent a Drone program is more than a rental service—it's a launchpad for a future-proof career." },
          {
            text: 'Drones are transforming industries—from real estate and construction to agriculture, logistics, and filmmaking. Our program gives you access to cutting-edge drone technology without the high upfront costs, so you can start offering services, build your portfolio, and earn income from day one.',
          },
          {
            text: "Whether you're looking to start a full-time drone career, build a freelance side hustle, or transition out of unemployment, this is your chance to gain hands-on experience with pro-grade equipment, learn on the job, and take advantage of a fast-growing market with endless opportunities.",
          },
          {
            text: 'Turn your free time into paid gigs by offering drone services for real estate, agriculture, inspections, or events. Build your skills, explore your passion for aerial photography, or test the waters of a drone-based business. With professional-grade drones available when you need them, axldrone empowers you to fly toward financial freedom, one mission at a time.',
          },
          { text: 'From passion to profession—axldrone helps you turn flight into a future.' },
        ],
      },
      {
        __component: 'rent-drone.bottom-banner-section',
        ImageAlt: 'Fly Smarter. Rent With Confidence.',
        Heading: 'Fly Smarter. Rent With Confidence.',
        Actions: [
          introButton("Let's Connect", '/contact'),
          introButton('Learn More', '#'),
        ],
      },
    ],
  };
}

async function upsertRentADroneSingle(strapi, data) {
  const uid = 'api::rent-a-drone.rent-a-drone';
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

  for (const action of ['find']) {
    const actionName = `api::rent-a-drone.rent-a-drone.${action}`;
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

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await ensurePublicPermissions(app);
    console.log('Seeding Rent a Drone single type…');
    await upsertRentADroneSingle(app, buildRentADronePayload());
    console.log('Done. Published Rent a Drone page.');
    console.log('Upload bento, service, and banner images in Strapi admin.');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
