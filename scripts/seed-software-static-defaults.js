'use strict';

/**
 * Publishes Software collection entry (slug: software) to match frontend backup:
 * `frontend/axldrone/src/lib/softwarePageStaticBackup.js`
 *
 * Media: uploads from `frontend/axldrone/public/images` (or placeholders when paths missing).
 *
 * Run: cd axldrone && npm run seed:software:static
 */

const fs = require('fs-extra');
const path = require('path');
const mime = require('mime-types');

function defaultPublicImagesRoot() {
  return path.resolve(__dirname, '../../frontend/axldrone/public/images');
}

/** Stable upload names → files under public/images (fallback SVGs when software assets absent). */
const PUBLIC_IMAGE_MAP = [
  ['sw-logo', 'software/logo1.png'],
  ['sw-store1', 'software/store1.png'],
  ['sw-store2', 'software/store2.png'],
  ['sw-phone', 'software/bannerview.png'],
  ['sw-video-thumb', 'software/popup-bg.png'],
  ['sw-play', 'software/play1.png'],
  ['sw-aud-1', 'comp/icon1.png'],
  ['sw-aud-2', 'comp/icon2.png'],
  ['sw-aud-3', 'comp/icon3.png'],
  ['sw-about', 'software/about.png'],
  ['sw-feat-1', 'product/feat1.png'],
  ['sw-feat-2', 'product/feat2.png'],
  ['sw-feat-3', 'product/feat3.png'],
  ['sw-feat-4', 'product/feat4.png'],
  ['sw-feat-5', 'product/feat5.png'],
  ['sw-feat-6', 'product/feat6.png'],
  ['sw-feat-7', 'product/feat7.png'],
  ['sw-feat-8', 'product/feat8.png'],
  ['sw-feat-9', 'product/feat9.png'],
  ['sw-feat-10', 'product/feat10.png'],
  ['sw-feat-11', 'product/feat11.png'],
  ['sw-graphic', 'software/graphic1.png'],
];

const FALLBACK_SVG = 'home/logos1.svg';

async function uploadFile(strapi, fileInput, name) {
  return strapi.plugin('upload').service('upload').upload({
    files: fileInput,
    data: {
      fileInfo: {
        alternativeText: `Static software seed: ${name}`,
        caption: name,
        name,
      },
    },
  });
}

async function findExistingUploadByName(strapi, stableName) {
  return strapi.db.query('plugin::upload.file').findOne({
    where: { name: stableName },
  });
}

async function uploadFromDisk(strapi, absPath, stableName) {
  if (!(await fs.pathExists(absPath))) {
    throw new Error(`Missing file: ${absPath}`);
  }
  const existing = await findExistingUploadByName(strapi, stableName);
  if (existing?.id) return existing;
  const stat = await fs.stat(absPath);
  const base = path.basename(absPath);
  const mimetype = mime.lookup(absPath) || 'application/octet-stream';
  const fileData = {
    filepath: absPath,
    originalFileName: base,
    size: stat.size,
    mimetype,
  };
  const uploaded = await uploadFile(strapi, fileData, stableName);
  return Array.isArray(uploaded) ? uploaded[0] : uploaded;
}

function mediaId(file) {
  if (!file) return null;
  const n = file.id;
  if (n == null) throw new Error('Upload response missing numeric id');
  return n;
}

function m(id) {
  return id ? { id } : null;
}

async function uploadLocalPublicImages(strapi) {
  const root = process.env.AXLDRONE_PUBLIC_IMAGES || defaultPublicImagesRoot();
  if (!(await fs.pathExists(root))) {
    throw new Error(`Public images folder not found: ${root}`);
  }

  const pathToId = new Map();
  const ids = {};

  for (const [key, rel] of PUBLIC_IMAGE_MAP) {
    let absPath = path.resolve(root, rel.replace(/^\//, ''));
    if (!(await fs.pathExists(absPath))) {
      absPath = path.resolve(root, FALLBACK_SVG);
    }
    process.stdout.write(`Uploading ${key} ← ${rel}… `);

    let id;
    if (pathToId.has(absPath)) {
      id = pathToId.get(absPath);
      console.log('reuse', id);
    } else {
      const existingByName = await findExistingUploadByName(strapi, key);
      if (existingByName?.id) {
        id = mediaId(existingByName);
        pathToId.set(absPath, id);
        console.log('reuse-existing', id);
        ids[key] = id;
        continue;
      }
      const file = await uploadFromDisk(strapi, absPath, key);
      id = mediaId(file);
      pathToId.set(absPath, id);
      console.log('ok', id);
    }
    ids[key] = id;
  }
  return ids;
}

function buildSoftwarePayload(I) {
  return {
    title: 'Software',
    slug: 'software',
    Blocks: [
      {
        __component: 'blocks.software-app-intro',
        logo: m(I['sw-logo']),
        logoAlt: 'App logo',
        introLine:
          'A comprehensive app that helps to track the {Drone, Flight} activities, Log and Compliance',
        appStoreLabel: 'Get the app on',
        appStoreLink: '#',
        playStoreLink: '#',
        appStoreBadge: m(I['sw-store1']),
        appStoreBadgeAlt: 'Download on App Store',
        playStoreBadge: m(I['sw-store2']),
        playStoreBadgeAlt: 'Get it on Google Play',
        phoneImage: m(I['sw-phone']),
        phoneImageAlt: 'Phone mockup',
        backgroundMarqueeText: 'THE PLATFORM',
        videoThumbnail: m(I['sw-video-thumb']),
        videoThumbnailAlt: 'Platform video',
        videoPreviewLabel: 'Take a Platform Tour',
        playIcon: m(I['sw-play']),
        playIconAlt: 'Play',
        platformTitle: 'Redefining the Flying Experience ',
        platformDescription:
          "axlviman is a powerful mobile application designed to simplify and enhance drone operations. Built to elevate the user experience, it offers a comprehensive suite of features for planning, managing, and executing drone missions—whether you're a beginner or a seasoned operator. With integrated project tracking, flight planning tools, and real-time access to DGCA regulations and compliance guidelines, axlviman ensures safe, efficient, and fully compliant",
        videoUrl: '/images/home/story1.mp4',
      },
      {
        __component: 'blocks.software-audience-section',
        heading: 'Who Is It For?',
        description:
          'For individuals and teams seeking a smarter, more streamlined way to plan, manage, and execute drone missions with clarity, control, and confidence.',
        items: [
          { title: 'Recreational use of drones', icon: m(I['sw-aud-1']), iconAlt: '' },
          {
            title: 'Amateurs and semi-professionals operating drones',
            icon: m(I['sw-aud-2']),
            iconAlt: '',
          },
          {
            title: 'Professionals and Industrial users handling specialized activities and tasks',
            icon: m(I['sw-aud-3']),
            iconAlt: '',
          },
        ],
        sideImage: m(I['sw-about']),
        sideImageAlt: 'Hand holding phone',
      },
      {
        __component: 'blocks.software-page-features-section',
        heading: 'Features',
        description: '',
        items: [
          {
            title: 'Registration and Tracking ',
            description:
              'Easily register your drones, track every flight, and keep all project records at your fingertips.',
            icon: m(I['sw-feat-1']),
            iconAlt: '',
          },
          {
            title: 'Flight Planning',
            description:
              'Plan smarter with precise waypoints, altitude settings, and geofencing to avoid restricted zones.',
            icon: m(I['sw-feat-2']),
            iconAlt: '',
          },
          {
            title: 'Pre-flight Checks',
            description:
              'Ensure safe missions with automated battery, firmware, and compliance checks before takeoff.',
            icon: m(I['sw-feat-3']),
            iconAlt: '',
          },
          {
            title: 'Data Management',
            description:
              'Plan smarter with precise waypoints, altitude settings, and geofencing to avoid restricted zones.',
            icon: m(I['sw-feat-4']),
            iconAlt: '',
          },
          {
            title: 'Data Visualization and Reports',
            description:
              'Ensure safe missions with automated battery, firmware, and compliance checks before takeoff.',
            icon: m(I['sw-feat-5']),
            iconAlt: '',
          },
          {
            title: 'AI-Powered Weather Integration',
            description:
              'Get real-time weather updates, instant alerts, and the best flight time recommendations.',
            icon: m(I['sw-feat-6']),
            iconAlt: '',
          },
          {
            title: 'Reminders & Notifications',
            description: 'Stay ahead with custom alerts and automated reminders for every project.',
            icon: m(I['sw-feat-7']),
            iconAlt: '',
          },
          {
            title: 'Incident Management',
            description:
              "Effortlessly track every drone's flight status and live logs to stay fully compliant and in control.",
            icon: m(I['sw-feat-8']),
            iconAlt: '',
          },
          {
            title: 'Historical Data and Reports',
            description:
              'Access a complete mission history with detailed records of projects, pilots, drones, and locations.',
            icon: m(I['sw-feat-9']),
            iconAlt: '',
          },
          {
            title: 'Track & Record',
            description:
              'Keep all drone data, pilot profiles, and license validations in one place while mapping responsibilities clearly.',
            icon: m(I['sw-feat-10']),
            iconAlt: '',
          },
          {
            title: 'Project Management',
            description:
              'Plan smarter with GPS-based location tracking, detailed project records, and automatic reminders for upcoming missions.',
            icon: m(I['sw-feat-11']),
            iconAlt: '',
          },
        ],
      },
      {
        __component: 'blocks.software-app-launch-banner',
        title: 'Axl Viman Is Now',
        highlight: 'Available',
        extraText: 'On',
        image: m(I['sw-graphic']),
        imageAlt: 'Axl Viman Is Now Available On',
        appStoreLink: '#',
        playStoreLink: '#',
        appStoreBadge: m(I['sw-store1']),
        appStoreBadgeAlt: 'Download on App Store',
        playStoreBadge: m(I['sw-store2']),
        playStoreBadgeAlt: 'Get it on Google Play',
        downloadButton: {
          text: 'Download Now',
          link: '#',
          type: 'border-btn',
          openInNewTab: false,
        },
      },
      {
        __component: 'blocks.split-reveal-section',
        subHead: '',
        headlineText:
          "Axl Viman brings together intelligent planning, real-time compliance, and seamless control to simplify modern drone operations. {Whether you're managing a single mission or scaling} enterprise workflows, it ensures every flight is efficient, reliable, and executed with confidence.",
        description: '',
      },
    ],
  };
}

async function seedStaticSoftware(strapi) {
  console.log('Uploading images for Software static seed…');
  const ids = await uploadLocalPublicImages(strapi);
  const payload = buildSoftwarePayload(ids);

  const uid = 'api::software.software';
  const row =
    (await strapi.db.query(uid).findOne({ where: { slug: 'software' } })) ||
    (await strapi.db.query(uid).findOne({ where: {} }));

  if (!row?.documentId) {
    await strapi.documents(uid).create({
      data: payload,
      status: 'published',
    });
    console.log('Software: created and published (slug: software).');
  } else {
    await strapi.documents(uid).update({
      documentId: row.documentId,
      data: payload,
      status: 'published',
    });
    console.log(`Software: updated and published (documentId: ${row.documentId}).`);
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await seedStaticSoftware(app);
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
