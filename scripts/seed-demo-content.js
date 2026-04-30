'use strict';

/**
 * Fills Home + Global and uploads media from the Next app public folder:
 *   frontend/axldrone/public/images
 * (resolved relative to this repo’s Strapi app at ../../frontend/axldrone/public/images).
 *
 * Run: cd axldrone && npm run seed:demo
 *
 * Optional: AXLDRONE_PUBLIC_IMAGES=/absolute/path/to/public/images
 *
 * Hero/story videos stay on public sample MP4s (no bundled mp4 in public/images).
 */

const fs = require('fs-extra');
const path = require('path');
const mime = require('mime-types');

const SAMPLE_VIDEOS = {
  heroPrimary:
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  heroSecondary:
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  story: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
};

function defaultPublicImagesRoot() {
  return path.resolve(__dirname, '../../frontend/axldrone/public/images');
}

/**
 * Strapi field key → file under public/images (matches how the Next app references /images/...).
 * Reuses home SVGs where there is no dedicated asset (same file → one Strapi upload via cache).
 */
const PUBLIC_IMAGE_MAP = [
  ['banner-drone-a', 'home/build1.svg'],
  ['banner-drone-b', 'home/testi-logo.svg'],
  ['drone-card-peregrine', 'home/logos1.svg'],
  ['drone-card-f400', 'home/logos2.svg'],
  ['solution-aerial', 'home/logos3.svg'],
  ['solution-security', 'home/logos4.svg'],
  ['build-section', 'home/build1.svg'],
  ['component-battery', 'home/logos5.svg'],
  ['component-motor', 'home/logos6.svg'],
  ['software-aakash', 'home/logos7.svg'],
  ['software-viman', 'home/logos8.svg'],
  ['story-image', 'home/logos9.svg'],
  ['testimonial-face', 'home/testi-logo.svg'],
  ['logo-partner-1', 'home/logos1.svg'],
  ['logo-partner-2', 'home/logos2.svg'],
  ['logo-partner-3', 'home/logos3.svg'],
  ['logo-partner-4', 'home/logos4.svg'],
  ['news-1', 'home/logos10.svg'],
  ['news-2', 'home/logos11.svg'],
  ['industry-1', 'home/logos12.svg'],
  ['industry-2', 'home/logos13.svg'],
  ['industry-3', 'award1.svg'],
  ['industry-4', 'award2.svg'],
  ['mega-teaser-a', 'home/logos2.svg'],
  ['mega-teaser-b', 'home/logos3.svg'],
  ['mega-promo', 'home/build1.svg'],
  ['favicon', 'gem.svg'],
  ['header-logo', 'header-logo.svg'],
  ['footer-logo', 'footer-logo.svg'],
  ['og-share', 'home/build1.svg'],
];

function getFileSizeInBytes(filePath) {
  return fs.statSync(filePath).size;
}

async function uploadFile(strapi, fileInput, name) {
  return strapi.plugin('upload').service('upload').upload({
    files: fileInput,
    data: {
      fileInfo: {
        alternativeText: `From Next public/images: ${name}`,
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
  if (existing?.id) {
    return existing;
  }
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
  const file = Array.isArray(uploaded) ? uploaded[0] : uploaded;
  return file;
}

/** Media relations use plugin::upload.file numeric id (not document id). */
function mediaId(file) {
  if (!file) return null;
  if (typeof file === 'number') return file;
  const n = file.id;
  if (n == null) throw new Error('Upload response missing numeric id');
  return n;
}

function m(id) {
  return id ? { id } : null;
}

/** Dedupe by absolute path so the same SVG is not uploaded many times. */
async function uploadLocalPublicImages(strapi) {
  const root = process.env.AXLDRONE_PUBLIC_IMAGES || defaultPublicImagesRoot();
  if (!(await fs.pathExists(root))) {
    throw new Error(
      `Public images folder not found: ${root}\nSet AXLDRONE_PUBLIC_IMAGES or place the Next app at frontend/axldrone.`,
    );
  }

  const pathToId = new Map();
  const ids = {};

  for (const [key, rel] of PUBLIC_IMAGE_MAP) {
    const absPath = path.resolve(root, rel.replace(/^\//, ''));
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

function buildHomeData(I) {
  return {
    title: 'Home',
    banner: [
      {
        title: 'Peregrine (demo hero A)',
        description:
          'Sturdy, long-lasting airframe demo — background video is a public sample MP4; drone image is a labeled placeholder.',
        backgroundVideoUrl: SAMPLE_VIDEOS.heroPrimary,
        droneImage: m(I['banner-drone-a']),
        buttons: [
          { text: 'Explore Peregrine', link: '#explore', variant: 'secondary' },
          { text: 'Buy Now', link: '#buy', variant: 'primary' },
        ],
      },
      {
        title: 'F400 (demo hero B)',
        description: 'Second slide to verify Swiper + video switching.',
        backgroundVideoUrl: SAMPLE_VIDEOS.heroSecondary,
        droneImage: m(I['banner-drone-b']),
        buttons: [
          { text: 'Compare models', link: '#compare', variant: 'secondary' },
          { text: 'Contact sales', link: '#contact', variant: 'primary' },
        ],
      },
    ],
    Blocks: [
      {
        __component: 'blocks.cta-section',
        title: 'Ready for industrial flight?',
        description:
          'This CTA block is filled for layout checks. Replace copy in Strapi when you go live.',
        buttons: [
          { text: 'Get a quote', link: '#quote', variant: 'primary' },
          { text: 'Download brochure', link: '#brochure', variant: 'secondary' },
        ],
      },
      {
        __component: 'blocks.split-reveal-section',
        subHead: 'We provide end-to-end drone solutions for professional and industrial segments.',
        highlightedTextHtml:
          'axldrone is a leader in industrial drone solutions, <span class="highlight">offering purpose-built drones</span>, avionics, and ground control software.',
      },
      {
        __component: 'blocks.our-drones',
        sectionTitle: 'Our Drones',
        drones: [
          {
            title: 'Peregrine',
            description: 'Precision-crafted platform — placeholder image: Peregrine.',
            image: m(I['drone-card-peregrine']),
            variant: 'large',
            theme: 'dark',
            links: [
              { text: 'Learn More', link: '#', variant: 'secondary' },
              { text: 'Buy Now', link: '/products/peregrine', variant: 'primary' },
            ],
          },
          {
            title: 'F400',
            description: 'Payload-ready — placeholder image: F400.',
            image: m(I['drone-card-f400']),
            variant: 'small',
            theme: 'dark',
            links: [
              { text: 'Learn More', link: '#', variant: 'secondary' },
              { text: 'Buy Now', link: '/products/f400', variant: 'primary' },
            ],
          },
        ],
      },
      {
        __component: 'blocks.solutions-section',
        heading: 'Solutions',
        description:
          'Demo section — each card has a distinct placeholder image (Solution Aerial / Security).',
        items: [
          {
            title: 'Aerial Photography',
            description: 'High-quality aerial imaging — image: solution-aerial.',
            image: m(I['solution-aerial']),
          },
          {
            title: 'Border Patrol & Security',
            description: 'Monitoring and patrol — image: solution-security.',
            image: m(I['solution-security']),
          },
        ],
      },
      {
        __component: 'blocks.build-section',
        heading: 'Build your Drone',
        description: 'Configurator teaser — wide purple placeholder labeled Build Section.',
        image: m(I['build-section']),
        buttons: [{ text: 'Build Your Drone', link: '/build', variant: 'primary' }],
      },
      {
        __component: 'blocks.drone-components-section',
        heading: 'Drone Components',
        description: 'Spare parts and modules — two placeholder SKUs.',
        buttons: [{ text: 'Buy Drone Components', link: '/buy', variant: 'primary' }],
        items: [
          {
            title: 'axl everfly 8000 mAh 3S',
            description: 'Battery pack — placeholder: Battery.',
            image: m(I['component-battery']),
          },
          {
            title: 'axl brushless motor 920KV',
            description: 'Motor module — placeholder: Motor.',
            image: m(I['component-motor']),
          },
        ],
      },
      {
        __component: 'blocks.software-features-section',
        heading: 'Software That Powers Every Flight',
        description: 'Two feature cards with labeled placeholders (Aakash / Viman).',
        items: [
          {
            title: 'aakash Platform',
            description: 'Fleet management — see placeholder Aakash.',
            image: m(I['software-aakash']),
          },
          {
            title: 'Viman App',
            description: 'Field operations — see placeholder Viman.',
            image: m(I['software-viman']),
          },
        ],
      },
      {
        __component: 'blocks.story-section',
        heading: 'Success Stories From the Field',
        subHead: 'Video + one image slide to verify both modes.',
        ctaText: 'View All Case Studies',
        ctaLink: '#stories',
        items: [
          {
            desc: '<span class="highlight">TKM Logistics</span> — demo story with sample MP4.',
            type: 'video',
            video: SAMPLE_VIDEOS.story,
            duration: 8000,
          },
          {
            desc: '<span class="highlight">Static story</span> — image mode with story-image placeholder.',
            type: 'image',
            image: m(I['story-image']),
            duration: 5000,
          },
        ],
      },
      {
        __component: 'blocks.testimonials-section',
        items: [
          {
            quote:
              'Demo testimonial — their products are world-class and operationally strong.',
            name: 'Lt Col Narendra Tripathi (Retd)',
            role: 'Co-Founder & CEO / Zenerative Minds',
            image: m(I['testimonial-face']),
          },
        ],
      },
      {
        __component: 'blocks.partner-logos-section',
        heading: "Don't Just Take Our Word for It",
        description: 'Four grayscale partner placeholders — verify marquee loads each file.',
        logos: [
          { src: m(I['logo-partner-1']), alt: 'Partner logo 1' },
          { src: m(I['logo-partner-2']), alt: 'Partner logo 2' },
          { src: m(I['logo-partner-3']), alt: 'Partner logo 3' },
          { src: m(I['logo-partner-4']), alt: 'Partner logo 4' },
        ],
      },
      {
        __component: 'blocks.news-section',
        heading: 'News & Insights',
        description: 'Two news cards with distinct thumbnails.',
        ctaText: 'Read All News & Insights',
        ctaLink: '/news',
        items: [
          {
            title: 'Peregrine featured at national briefing (demo)',
            desc: 'Placeholder news card 1 — thumbnail labeled News 1.',
            image: m(I['news-1']),
            link: '#news-1',
          },
          {
            title: 'New software release for field teams (demo)',
            desc: 'Placeholder news card 2 — thumbnail labeled News 2.',
            image: m(I['news-2']),
            link: '#news-2',
          },
        ],
      },
      {
        __component: 'blocks.faq-section',
        heading: 'FAQs',
        description: 'Quick answers — demo copy only.',
        items: [
          {
            question: 'What industries use axldrone solutions?',
            answer:
              'Infrastructure, agriculture, mining, energy, and security — demo answer text.',
          },
          {
            question: 'Is this content real?',
            answer:
              'No — npm run seed:demo copies files from frontend/axldrone/public/images into Strapi; replace before production.',
          },
        ],
      },
      {
        __component: 'blocks.industry-logos-section',
        logos: [
          { src: m(I['industry-1']), alt: 'Industry 1' },
          { src: m(I['industry-2']), alt: 'Industry 2' },
          { src: m(I['industry-3']), alt: 'Industry 3' },
          { src: m(I['industry-4']), alt: 'Industry 4' },
        ],
      },
    ],
  };
}

function buildGlobalData(I) {
  return {
    siteName: 'AxlDrone (demo content)',
    siteDescription:
      'Demo global entry — header/footer logos and menus below are for UI verification only.',
    favicon: m(I.favicon),
    headerLogo: m(I['header-logo']),
    footerLogo: m(I['footer-logo']),
    defaultSeo: {
      metaTitle: 'AxlDrone — Industrial drones (demo)',
      metaDescription:
        'Demo SEO from seed:demo — replace with production copy and real OG image.',
      shareImage: m(I['og-share']),
    },
    headerUtilityButtons: [
      { text: 'Sign in', link: '#signin', variant: 'secondary', openInNewTab: false },
      { text: 'Get quote', link: '#quote', variant: 'primary', openInNewTab: false },
    ],
    headerMenu: [
      {
        label: 'Products',
        url: '/products',
        openInNewTab: false,
        menuType: 'simple_link',
        children: [],
      },
      {
        label: 'Solutions',
        url: '#',
        openInNewTab: false,
        menuType: 'dropdown',
        children: [
          { label: 'Aerial survey', url: '#survey', openInNewTab: false },
          { label: 'Security', url: '#security', openInNewTab: false },
          { label: 'Logistics', url: '#logistics', openInNewTab: false },
        ],
      },
      {
        label: 'Support',
        url: '#',
        openInNewTab: false,
        menuType: 'mega',
        children: [],
        megaPanel: {
          productTeasers: [
            {
              image: m(I['mega-teaser-a']),
              title: 'Peregrine',
              subtitle: 'Heavy lift — teaser A',
              link: '#peregrine',
            },
            {
              image: m(I['mega-teaser-b']),
              title: 'F400',
              subtitle: 'Compact field unit — teaser B',
              link: '#f400',
            },
          ],
          linkColumnsLeft: [
            {
              columnTitle: 'Learn',
              links: [
                { label: 'Documentation', url: '#docs', openInNewTab: false },
                { label: 'Training', url: '#training', openInNewTab: false },
              ],
            },
          ],
          linkColumnsRight: [
            {
              columnTitle: 'Company',
              links: [
                { label: 'About', url: '#about', openInNewTab: false },
                { label: 'Careers', url: '#careers', openInNewTab: false },
              ],
            },
          ],
          promoImage: m(I['mega-promo']),
          promoButton: { text: 'View offers', link: '#offers', variant: 'primary', openInNewTab: false },
        },
      },
    ],
    footerColumns: [
      {
        heading: 'Products',
        variant: 'default',
        links: [
          { label: 'Peregrine', url: '#peregrine', openInNewTab: false },
          { label: 'F400', url: '#f400', openInNewTab: false },
          { label: 'Components', url: '#components', openInNewTab: false },
        ],
      },
      {
        heading: 'Company',
        variant: 'default',
        links: [
          { label: 'About', url: '#about', openInNewTab: false },
          { label: 'News', url: '/news', openInNewTab: false },
          { label: 'Contact', url: '#contact', openInNewTab: false },
        ],
      },
      {
        heading: 'Legal',
        variant: 'compact',
        links: [
          { label: 'Privacy', url: '#privacy', openInNewTab: false },
          { label: 'Terms', url: '#terms', openInNewTab: false },
        ],
      },
    ],
  };
}

async function seedDemo(strapi) {
  console.log('Uploading from Next public/images (see PUBLIC_IMAGE_MAP in this script)…');
  const ids = await uploadLocalPublicImages(strapi);
  const homePayload = buildHomeData(ids);
  const globalPayload = buildGlobalData(ids);

  const homeRow = await strapi.db.query('api::home.home').findOne({ where: {} });
  if (!homeRow) {
    await strapi.documents('api::home.home').create({
      data: homePayload,
      status: 'published',
    });
    console.log('Home: created and published.');
  } else {
    await strapi.documents('api::home.home').update({
      documentId: homeRow.documentId,
      data: homePayload,
      status: 'published',
    });
    console.log('Home: updated and published.');
  }

  const globalRow = await strapi.db.query('api::global.global').findOne({ where: {} });
  if (!globalRow) {
    await strapi.documents('api::global.global').create({
      data: globalPayload,
    });
    console.log('Global: created.');
  } else {
    await strapi.documents('api::global.global').update({
      documentId: globalRow.documentId,
      data: globalPayload,
    });
    console.log('Global: updated.');
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await seedDemo(app);
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
