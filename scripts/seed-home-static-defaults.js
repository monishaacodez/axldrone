'use strict';

/**
 * Publishes Home (banner + Blocks) to match the real frontend fallback chain:
 *   - defaultHomePayload.js (hero, split-reveal, story, testimonials, partner, faq, industry)
 *   - ProductGrid, SolutionsSection, BuildSection, DroneSection, SoftwareFeatures, NewsSection
 *     DEFAULT_* copy when Strapi/cards are empty (see those files under frontend/axldrone/src/components).
 *
 * Images under public/images/home that are missing from the repo are mapped to existing SVGs
 * so Strapi still gets stable media ids (same URLs the Next app would use for static fallbacks).
 *
 * Run: cd axldrone && npm run seed:home:static
 *
 * //TODO: When any of the above defaults change, update this script to match.
 */

const fs = require('fs-extra');
const path = require('path');
const mime = require('mime-types');

/** defaultHomePayload.js — DEFAULT_HERO_SLIDES */
const HERO_SLIDES = [
  {
    title: 'Peregrine',
    description:
      'Sturdy, long-lasting Carbon Fiber Quadcopter Airframe, crafted with precision and passion.',
    backgroundVideoUrl: '/images/home/video2.mp4',
    buttons: [
      { text: 'Explore Peregrine', link: '#', variant: 'secondary' },
      { text: 'Buy Now', link: '#', variant: 'primary' },
    ],
  },
  {
    title: 'F400',
    description: 'Quiet Strength. Relentless Performance',
    backgroundVideoUrl: '/images/home/video2.mp4',
    buttons: [
      { text: 'Explore F400', link: '#', variant: 'secondary' },
      { text: 'Buy Now', link: '#', variant: 'primary' },
    ],
  },
  {
    title: 'axl 30',
    description: 'Designed for Adventurers. Built by You',
    backgroundVideoUrl: '/images/home/video2.mp4',
    buttons: [
      { text: 'Explore axl 30', link: '#', variant: 'secondary' },
      { text: 'Buy Now', link: '#', variant: 'primary' },
    ],
  },
];

/** defaultHomePayload.js — split-reveal block */
const SPLIT_REVEAL = {
  subHead: 'We provide end to end drone solutions for professional and industrial segments.',
  beforeHighlight:
    'axldrone is a leader in industrial drone solutions, ',
  highlightedText: 'offering purpose-built drones',
  afterHighlight:
    ', Powerfill avionics, and advanced ground control software. Backed by more than a decade of global R&D and project execution experience',
};

/** defaultHomePayload.js — story slides */
const STORY_ITEMS = [
  {
    highlightedText: 'TKM Logistics',
    afterHighlight:
      " made their complex journey efficient by integration of axldrones' advanced tracking services throughout the project",
    video: '/images/home/story1.mp4',
  },
  {
    highlightedText: 'SkyBuild',
    afterHighlight:
      ' transformed their large-scale operations efficiently by adopting axldrones precision mapping solutions',
    video: '/images/home/video2.mp4',
  },
  {
    highlightedText: 'GeoStruct',
    afterHighlight:
      ' improved project visibility significantly by leveraging axldrones’ intelligent monitoring systems throughout the lifecycle',
    video: '/images/home/story1.mp4',
  },
  {
    highlightedText: 'InfraCore',
    afterHighlight:
      ' streamlined their workflow processes efficiently by implementing axldrones’ real-time aerial analytics',
    video: '/images/home/video2.mp4',
  },
];

/** defaultHomePayload.js — testimonials */
const TESTIMONIALS = [
  {
    quote:
      "I am pleased to share my strong endorsement of the drone components supplied by axldrone. Their products are truly world-class and have consistently delivered the desired operational outcomes on the ground across recent projects.",
    name: 'Lt Col Narendra Tripathi (Retd)',
    role: 'Co-Founder & CEO / Zenerative Minds',
    imageKey: 'testimonial-1',
  },
  {
    quote:
      'axldrone has consistently delivered reliable and high-performance drone systems in real-world mission environments. Their engineering quality and operational stability have significantly improved our deployment efficiency across multiple projects.',
    name: 'Arjun Nair',
    role: 'Operations Lead / SkyTech Solutions',
    imageKey: 'testimonial-2',
  },
  {
    quote: 'Reliable and precise systems for industrial use.',
    name: 'Meera Iyer',
    role: 'Project Manager / AeroWorks Pvt Ltd',
    imageKey: 'testimonial-3',
  },
  {
    quote:
      'The seamless integration and strong engineering behind axldrone products helped us optimize performance and reduce operational downtime. Their support team was also highly responsive throughout the process.',
    name: 'Rahul Verma',
    role: 'Technical Head / DroneCorp India',
    imageKey: 'testimonial-4',
  },
  {
    quote: 'Consistent results across deployments.',
    name: 'Karthik Reddy',
    role: 'CTO / AeroDynamics Pvt Ltd',
    imageKey: 'testimonial-5',
  },
  {
    quote:
      'axldrone offers scalable and efficient drone solutions that align perfectly with modern operational requirements. Their technology enabled us to enhance productivity and maintain reliability across projects.',
    name: 'Priya Nair',
    role: 'Program Manager / SkyGrid Systems',
    imageKey: 'testimonial-6',
  },
  {
    quote:
      'From performance to support, axldrone exceeded expectations in every area. Their systems are robust, future-ready, and designed to deliver consistent outcomes in demanding environments.',
    name: 'Vikram Singh',
    role: 'Lead Engineer / Falcon Robotics',
    imageKey: 'testimonial-7',
  },
];

/** defaultHomePayload.js — FAQ */
const FAQ_ITEMS = [
  {
    question: 'What industries can benefit from axldrone solutions?',
    answer:
      'axldrone solutions serve industries such as infrastructure, agriculture, mining, energy, and security. Our drones enable advanced aerial data collection, automation, and real-time insights for efficient operations.',
  },
  {
    question: 'What makes axldrone different from other drone companies?',
    answer:
      'axldrone provides end-to-end solutions combining high-performance drones, intelligent software, and analytics. Our focus on industrial use cases and customization sets us apart from generic drone providers.',
  },
  {
    question: 'Does axldrone provide autonomous drone operations?',
    answer:
      'Yes, axldrone offers fully autonomous drone systems with AI-powered navigation, mission planning, and automated data capture for complex industrial environments.',
  },
  {
    question: 'What software platforms are included with axldrone solutions?',
    answer:
      'Our ecosystem includes mission planning tools, fleet management systems, and advanced analytics dashboards that provide actionable insights from collected aerial data.',
  },
  {
    question: 'Can axldrone solutions be customized for specific projects?',
    answer:
      'Absolutely. We design and configure drone systems based on project-specific requirements, including payload customization, flight parameters, and data processing workflows.',
  },
  {
    question: 'How does axldrone ensure data accuracy and reliability?',
    answer:
      'We use high-precision sensors, advanced calibration techniques, and AI-based validation processes to ensure accurate, reliable, and consistent data outputs across all missions.',
  },
];

/** ProductGrid/index.jsx — StaticProductGrid */
const PRODUCT_GRID = {
  sectionTitle: 'Our Drones',
  drones: [
    {
      title: 'Peregrine',
      description:
        'Precision Crafted for Enduring Performance and Impeccable Flight Stability',
      imageKey: 'product-prd1',
      variant: 'large',
      theme: 'dark',
      links: [
        { text: 'Learn More', link: '#', variant: 'secondary' },
        { text: 'Buy Now', link: '/products/peregrine', variant: 'primary' },
      ],
    },
    {
      title: 'F400',
      description: 'Unmatched Payload Versatility and Precision Performance for Rugged Terrain Missions',
      imageKey: 'product-prd2',
      variant: 'small',
      theme: 'dark',
      links: [
        { text: 'Learn More', link: '#', variant: 'secondary' },
        { text: 'Buy Now', link: '/products/peregrine', variant: 'primary' },
      ],
    },
    {
      title: 'axl 30L',
      description: 'Carbon Fiber FPV Quadcopter Airframe that provides durability and lightweight performance',
      imageKey: 'product-prd3',
      variant: 'small',
      theme: 'light',
      links: [
        { text: 'Learn More', link: '#', variant: 'secondary' },
        { text: 'Buy Now', link: '/products/axl30L', variant: 'primary' },
      ],
    },
  ],
};

/** SolutionsSection/index.jsx — DEFAULT_HEADING, DEFAULT_DESC, DEFAULT_ITEMS */
const SOLUTIONS_SECTION = {
  heading: 'Solutions',
  description:
    'At AXL Drone, we deliver AI-powered, end-to-end industrial solutions—from high-endurance aerial platforms to advanced avionics—tailored for defense, agriculture, and mission-critical operations.',
  items: [
    {
      title: 'Aerial Photography',
      description: 'High-quality aerial photography providing clarity, coverage, and actionable visual data',
      imageKey: 'solution-s1',
    },
    {
      title: 'Border Patrol & Security',
      description: 'Enhance patrol efficiency using advanced drone monitoring and threat detection',
      imageKey: 'solution-s2',
    },
    {
      title: 'Agriculture',
      description: 'Monitor fields efficiently using advanced drones for precision agriculture insights',
      imageKey: 'solution-s3',
    },
    {
      title: 'Aerial Photography',
      description: 'High-quality aerial photography providing clarity, coverage, and actionable visual data',
      imageKey: 'solution-s4',
    },
  ],
};

/** BuildSection/index.jsx */
const BUILD_SECTION = {
  heading: 'Build your Drone',
  description:
    'Transform your vision into flight. Leverage our industrial-grade flight controllers, carbon-fiber frames, and high-efficiency motors to engineer a custom drone built for your specific mission',
  imageKey: 'build-section',
  buttons: [{ text: 'Build Your Drone', link: '/build', variant: 'primary' }],
};

/** DroneSection/index.jsx */
const DRONE_COMPONENTS_SECTION = {
  heading: 'Drone Components',
  description:
    'Enterprise-grade drone components and UAV parts including sensors, controllers, propulsion systems for high-performance aerial operations',
  buttons: [{ text: 'Buy Drone Components', link: '/Buy', variant: 'primary' }],
  items: [
    {
      title: 'axl everfly 8000 mAh 3S',
      description: 'High-quality aerial photography providing clarity, coverage, and actionable visual data',
      imageKey: 'drone-comp-1',
    },
    {
      title: 'axl 30 - DIY Drone Kit',
      description: 'Enhance patrol efficiency using advanced drone monitoring and threat detection',
      imageKey: 'drone-comp-2',
    },
    {
      title: 'axl Orbit',
      description: 'Accurate mapping solutions',
      imageKey: 'drone-comp-3',
    },
    {
      title: 'PDB 150',
      description: 'High-quality aerial photography providing clarity, coverage, and actionable visual data',
      imageKey: 'drone-comp-4',
    },
    {
      title: 'axl 30 - DIY Drone Kit',
      description: 'High-quality aerial photography providing clarity, coverage, and actionable visual data',
      imageKey: 'drone-comp-5',
    },
  ],
};

/** SoftwareFeatures/index.jsx */
const SOFTWARE_SECTION = {
  heading: 'Software That Powers Every Flight',
  description:
    'Unified software ecosystem combining Viman app and Aakash platform to plan, monitor, and optimize drone missions with control and seamless insights.',
  items: [
    {
      title: 'aakash Platform',
      description: 'aakash is a powerful, end-to-end drone management platform',
      imageKey: 'software-f1',
    },
    {
      title: 'Viman App',
      description:
        'axlviman is a powerful mobile application designed to simplify and enhance drone operations.',
      imageKey: 'software-f2',
    },
  ],
};

/** NewsSection/index.jsx */
const NEWS_SECTION = {
  heading: 'News & Insights',
  description:
    'Stay updated with axldrone news, innovations, industry insights, product launches etc',
  ctaText: 'Read All News & Insights',
  ctaLink: '/news',
  items: [
    {
      title: 'Our axl Peregrine drone showcased in front of the Honorable President of India',
      desc: 'Our drone axl Peregrine was featured prominently during a briefing witnessed by the Honourable President of India and the Defence Minister.',
      link: '#',
      imageKey: 'news-st-1',
    },
    {
      title: 'Advancing Industrial Drone Technology in South Asia',
      desc: 'Axl Drone continues to push boundaries in industrial UAV technology with new R&D centers.',
      link: '#',
      imageKey: 'news-st-2',
    },
  ],
};

/** defaultHomePayload — partner (14 logos) */
const PARTNER_LOGO_KEYS = [
  'logo-partner-1',
  'logo-partner-2',
  'logo-partner-3',
  'logo-partner-4',
  'logo-partner-5',
  'logo-partner-6',
  'logo-partner-7',
  'logo-partner-1',
  'logo-partner-2',
  'logo-partner-3',
  'logo-partner-4',
  'logo-partner-5',
  'logo-partner-6',
  'logo-partner-7',
];

/**
 * Stable upload names → files that exist under frontend/axldrone/public/images.
 * JPG/PNG paths from static components are not in repo; SVGs stand in so Strapi has media ids.
 */
const PUBLIC_IMAGE_MAP = [
  ['banner-drone-a', 'home/build1.svg'],
  ['banner-drone-b', 'home/testi-logo.svg'],
  ['banner-drone-c', 'home/logos3.svg'],
  ['product-prd1', 'home/logos1.svg'],
  ['product-prd2', 'home/logos2.svg'],
  ['product-prd3', 'home/logos3.svg'],
  ['solution-s1', 'home/logos4.svg'],
  ['solution-s2', 'home/logos5.svg'],
  ['solution-s3', 'home/logos6.svg'],
  ['solution-s4', 'home/logos4.svg'],
  ['build-section', 'home/build1.svg'],
  ['drone-comp-1', 'home/logos7.svg'],
  ['drone-comp-2', 'home/logos8.svg'],
  ['drone-comp-3', 'home/logos9.svg'],
  ['drone-comp-4', 'home/logos10.svg'],
  ['drone-comp-5', 'home/logos11.svg'],
  ['software-f1', 'home/logos12.svg'],
  ['software-f2', 'home/logos13.svg'],
  ['logo-partner-1', 'home/logos1.svg'],
  ['logo-partner-2', 'home/logos2.svg'],
  ['logo-partner-3', 'home/logos3.svg'],
  ['logo-partner-4', 'home/logos4.svg'],
  ['logo-partner-5', 'home/logos5.svg'],
  ['logo-partner-6', 'home/logos6.svg'],
  ['logo-partner-7', 'home/logos7.svg'],
  ['news-st-1', 'home/logos10.svg'],
  ['news-st-2', 'home/logos11.svg'],
  ['industry-1', 'home/logos8.svg'],
  ['industry-2', 'home/logos9.svg'],
  ['industry-3', 'home/logos10.svg'],
  ['industry-4', 'home/logos11.svg'],
  ['industry-5', 'home/logos12.svg'],
  ['industry-6', 'home/logos13.svg'],
  ['testimonial-1', 'home/logos1.svg'],
  ['testimonial-2', 'home/logos2.svg'],
  ['testimonial-3', 'home/logos3.svg'],
  ['testimonial-4', 'home/logos4.svg'],
  ['testimonial-5', 'home/logos5.svg'],
  ['testimonial-6', 'home/logos6.svg'],
  ['testimonial-7', 'home/logos7.svg'],
];

function defaultPublicImagesRoot() {
  return path.resolve(__dirname, '../../frontend/axldrone/public/images');
}

async function uploadFile(strapi, fileInput, name) {
  return strapi.plugin('upload').service('upload').upload({
    files: fileInput,
    data: {
      fileInfo: {
        alternativeText: `Static home seed: ${name}`,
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
  if (typeof file === 'number') return file;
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

function buildHomePayload(I) {
  const banner = HERO_SLIDES.map((slide, i) => ({
    title: slide.title,
    description: slide.description,
    backgroundVideoUrl: slide.backgroundVideoUrl,
    droneImage:
      i === 0 ? m(I['banner-drone-a']) : i === 1 ? m(I['banner-drone-b']) : m(I['banner-drone-c']),
    droneImageAlt: `${slide.title} hero visual`,
    buttons: slide.buttons,
  }));

  return {
    title: 'Home',
    banner,
    Blocks: [
      {
        __component: 'blocks.split-reveal-section',
        ...SPLIT_REVEAL,
      },
      {
        __component: 'blocks.our-drones',
        sectionTitle: PRODUCT_GRID.sectionTitle,
        drones: PRODUCT_GRID.drones.map((d) => ({
          title: d.title,
          description: d.description,
          image: m(I[d.imageKey]),
          imageAlt: `${d.title} product`,
          variant: d.variant,
          theme: d.theme,
          links: d.links,
        })),
      },
      {
        __component: 'blocks.solutions-section',
        heading: SOLUTIONS_SECTION.heading,
        description: SOLUTIONS_SECTION.description,
        items: SOLUTIONS_SECTION.items.map((it) => ({
          title: it.title,
          description: it.description,
          image: m(I[it.imageKey]),
          imageAlt: it.title,
        })),
      },
      {
        __component: 'blocks.build-section',
        heading: BUILD_SECTION.heading,
        description: BUILD_SECTION.description,
        image: m(I[BUILD_SECTION.imageKey]),
        imageAlt: 'Build your drone workspace',
        buttons: BUILD_SECTION.buttons,
      },
      {
        __component: 'blocks.drone-components-section',
        heading: DRONE_COMPONENTS_SECTION.heading,
        description: DRONE_COMPONENTS_SECTION.description,
        buttons: DRONE_COMPONENTS_SECTION.buttons,
        items: DRONE_COMPONENTS_SECTION.items.map((it) => ({
          title: it.title,
          description: it.description,
          image: m(I[it.imageKey]),
          imageAlt: it.title,
        })),
      },
      {
        __component: 'blocks.software-features-section',
        heading: SOFTWARE_SECTION.heading,
        description: SOFTWARE_SECTION.description,
        items: SOFTWARE_SECTION.items.map((it) => ({
          title: it.title,
          description: it.description,
          image: m(I[it.imageKey]),
          imageAlt: it.title,
        })),
      },
      {
        __component: 'blocks.story-section',
        heading: 'Success Stories From the Field',
        subHead: 'From harsh terrains, axldrone technologies enable reliable global mission success',
        ctaText: 'View All Case Studies',
        ctaLink: '#',
        items: STORY_ITEMS,
      },
      {
        __component: 'blocks.testimonials-section',
        items: TESTIMONIALS.map((t) => ({
          quote: t.quote,
          name: t.name,
          role: t.role,
          image: m(I[t.imageKey]),
          imageAlt: t.name,
        })),
      },
      {
        __component: 'blocks.partner-logos-section',
        heading: 'Don\u2019t Just Take Our Word for It',
        description:
          'See how industry leaders trust our drone solutions to deliver precision, efficiency, and real impact across projects worldwide.',
        logos: PARTNER_LOGO_KEYS.map((k, idx) => ({
          src: m(I[k]),
          alt: `Partner ${idx + 1}`,
        })),
      },
      {
        __component: 'blocks.news-section',
        heading: NEWS_SECTION.heading,
        description: NEWS_SECTION.description,
        ctaText: NEWS_SECTION.ctaText,
        ctaLink: NEWS_SECTION.ctaLink,
        items: NEWS_SECTION.items.map((it) => ({
          title: it.title,
          desc: it.desc,
          link: it.link,
          image: m(I[it.imageKey]),
          imageAlt: it.title,
        })),
      },
      {
        __component: 'blocks.faq-section',
        heading: 'FAQs',
        description: 'Quick answers to common questions about axldrone solutions',
        ctaTitle: 'Still have a question?',
        ctaDescription:
          'Talk to our drone experts for free. click below to schedule your consultation',
        ctaButtonText: 'Contact Us',
        ctaButtonLink: '/contact',
        items: FAQ_ITEMS,
      },
      {
        __component: 'blocks.industry-logos-section',
        logos: [1, 2, 3, 4, 5, 6].map((n) => ({
          src: m(I[`industry-${n}`]),
          alt: `industry ${n}`,
        })),
      },
    ],
  };
}

async function seedStaticHome(strapi) {
  console.log('Uploading images for static home restore (frontend fallback parity)…');
  const ids = await uploadLocalPublicImages(strapi);
  const homePayload = buildHomePayload(ids);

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
    console.log('Home: updated and published (frontend fallback + component DEFAULT_* parity).');
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await seedStaticHome(app);
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
