'use strict';

/**
 * Canonical text + public-path URLs for the product page (matches legacy Peregrine page).
 * Media library uploads are omitted; use *Url string fields pointing at Next `public/` assets.
 *
 * Used by: seed-product-peregrine.js, seed-product-axl-300.js
 */

function peregrineProductPayload() {
  const featureTitles = [
    'Carbon Fiber, ABS & Aluminum Built',
    'Dynamic Flight Diversion Capability',
    'Real-Time Broadcasting',
    'In-built Thermal Camera',
    'Day/Night Vision System',
    'Compact and Easy to Handle',
    'Exceptional Project Management',
  ];

  const useCaseDesc =
    'The AXL Peregrine is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.';

  return {
    title: 'Peregrine',
    slug: 'peregrine',
    metaKeywords:
      'Peregrine, drone, quadcopter, BVLOS, axldrone, carbon fiber, thermal camera',
    seo: {
      metaTitle: 'Peregrine | axl drone',
      metaDescription:
        'Sky’s Most Advanced Performer — Elite carbon fiber quadcopter for industrial and professional missions.',
      canonicalURL: '/products/peregrine/',
    },
    hero: {
      title: 'Peregrine',
      bannerLead: 'Sky’s Most Advanced Performer.',
      heroImageUrl: '/images/product/banner.png',
      imageAlt: 'Peregrine quadcopter on dark studio background',
      headingId: 'peregrine-hero-heading',
      titleTag: 'h1',
      actions: [
        {
          text: 'Buy Now',
          link: '#',
          variant: 'orange-border arrow-btn-blk',
          openInNewTab: false,
          downloadFilename: '',
        },
      ],
    },
    iconFeatures: featureTitles.map((title, i) => ({
      title,
      iconUrl: `/images/product/icon${i + 1}.png`,
      iconAlt: `${title} — icon`,
    })),
    splitReveal: {
      showHeading: false,
      className: 'splitextcreative dark-split-reveal',
      extraClass: '',
      asTag: 'div',
      splitBefore: 'Elite Carbon Fiber Quadcopter Airframe – ',
      splitHighlight: 'Precision Crafted',
      splitAfter:
        ' for Enduring Performance and Impeccable Flight Stability',
    },
    showcase: {
      extraClass: 'dark-product-showcase',
      watermarkText: 'Peregrine',
      parallax: true,
      view360: {
        folder: '/images/product360/',
        filenameX: 'view{index}.png',
        amountX: 10,
      },
    },
    featureSplitRows: [
      {
        rowId: 'peregrine-build',
        heading:
          'Robust build featuring carbon fiber, ABS, and aluminum structure',
        body: 'Crafted with carbon fiber, ABS, and aluminum, delivering superior strength, lightweight performance, durability, and resilience for demanding environments and precision operations.',
        reverse: false,
        imageUrl: '/images/product/case6.jpg',
        imageAlt: 'Close-up of drone arm with carbon fiber and motor hardware',
      },
      {
        rowId: 'peregrine-vision',
        heading:
          'Integrated thermal imaging and advanced day/night vision system',
        body: 'Integrated thermal imaging and day/night vision system ensures clear visibility, accurate detection, and reliable performance across low light environments.',
        reverse: false,
        imageUrl: '/images/product/case7.jpg',
        imageAlt: 'Gimbal-mounted dual camera system on the drone',
      },
      {
        rowId: 'peregrine-compact',
        heading:
          'Highly compact design enabling quick handling and deployment',
        body: 'Compact, lightweight design ensures effortless handling, quick deployment, and improved maneuverability, enabling operators to perform efficiently in dynamic environments.',
        reverse: false,
        imageUrl: '/images/product/case8.jpg',
        imageAlt: 'Compact drone underside showing sensors and airframe',
      },
    ],
    useCases: {
      introHeading: 'Designed For BVLOS Operations',
      introDesc:
        'Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power',
      featured: {
        title: 'Defence & Law Enforcement',
        desc: useCaseDesc,
        imageUrl: '/images/product/case1.jpg',
        imageAlt: 'Peregrine drone in defence and law enforcement scenario',
      },
      cases: [
        {
          title: 'Border Patrol & Security',
          desc: useCaseDesc,
          imageUrl: '/images/product/case2.jpg',
          imageAlt: 'Drone supporting border patrol and security operations',
        },
        {
          title: 'Aerial Photography',
          desc: useCaseDesc,
          imageUrl: '/images/product/case3.jpg',
          imageAlt: 'Drone used for professional aerial photography',
        },
        {
          title: 'Search & Rescue Operations',
          desc: useCaseDesc,
          imageUrl: '/images/product/case4.jpg',
          imageAlt: 'Drone assisting search and rescue mission',
        },
        {
          title: 'Survey & Mapping',
          desc: useCaseDesc,
          imageUrl: '/images/product/case5.jpg',
          imageAlt: 'Drone conducting aerial survey and mapping',
        },
      ],
    },
    specifications: {
      introHeading: 'Specifications',
      introDesc: 'Quadcopter · Carbon Fibre, ABS & Aluminum',
      groups: [
        {
          groupTitle: 'General',
          rows: [
            { label: 'Weight', valueText: '5.07 lbs (2300 g)' },
            { label: 'Frame Construction', valueText: 'Carbon Fibre, ABS & Aluminum' },
            { label: 'Frame Configuration', valueText: 'Frame Configuration' },
            { label: 'Screen Size', valueText: '7 inch' },
          ],
        },
        {
          groupTitle: 'Performance',
          rows: [
            { label: 'Endurance', valueText: '45 minutes' },
            { label: 'Range', valueText: '15 Kms' },
            { label: 'Max Cruising Speed', valueText: '15 m/s (~54 km/h)' },
            { label: 'Transmission Distance', valueText: '15 Kms' },
          ],
        },
        {
          groupTitle: 'Camera & Video',
          rows: [
            {
              label: 'Onboard Cameras',
              valueText: '4K Night Vision Gimbal Camera with 6X Digital Zoom',
            },
            { label: 'Image Resolution', valueText: '720p@30fps, 1080p@30/60fps' },
            {
              label: 'Video/Photo Output Formats',
              valueText: 'MP4, MOV (MPEG-4 AVC/H.264), JPEG, DNG',
            },
          ],
        },
        {
          groupTitle: 'Storage & Connectivity',
          rows: [
            { label: 'Internal Storage', valueText: '64 GB (Expandable)' },
            { label: 'Supported SD Cards', valueText: 'MicroSD Class 10 up to 128GB' },
            { label: 'Control', valueText: 'axl Radio Controller' },
          ],
        },
        {
          groupTitle: 'Systems',
          rows: [
            { label: 'Positioning', valueText: 'GNSS (Global Navigation Satellite System)' },
            {
              label: 'Obstacle Sensors',
              valueText: 'Optical Flow Sensor / Ground Distance Sensor',
            },
            { label: 'Power System', valueText: '6S Lithium Polymer Battery' },
            { label: 'Propulsion', valueText: 'BLDC Motor & Nylon Fiber Propeller' },
          ],
        },
      ],
    },
    brochureCta: {
      headingId: 'peregrine-brochure-heading',
      title: 'Learn More About Peregrine?',
      brochureImageUrl: '/images/product/book.png',
      brochureAlt: 'Peregrine Drone brochure cover',
      brochurePdfUrl: '/documents/peregrine-brochure.pdf',
      brochureDownloadFilename: 'peregrine-brochure.pdf',
      downloadButtonText: 'Download Brochure',
    },
    ctaBanner: {
      titleLine1: 'Ready To Get Started ',
      titleLine2: 'With Axldrone',
      description: 'Our team is ready to help you. Get in touch with us now!',
      button: {
        text: 'Request a Quote',
        link: '#',
        variant: 'orange-border arrow-btn-blk',
        openInNewTab: false,
        downloadFilename: '',
      },
    },
    logoSlider: {
      showHeading: false,
      title: '',
      desc: '',
      align: 'center',
      sectionClassName: 'industry-slider',
      logos: [
        { imageUrl: '/images/home/logos8.svg', alt: 'industry 1' },
        { imageUrl: '/images/home/logos9.svg', alt: 'industry 2' },
        { imageUrl: '/images/home/logos10.svg', alt: 'industry 3' },
        { imageUrl: '/images/home/logos11.svg', alt: 'industry 4' },
        { imageUrl: '/images/home/logos12.svg', alt: 'industry 5' },
        { imageUrl: '/images/home/logos13.svg', alt: 'industry 6' },
      ],
    },
  };
}

/** Same layout as Peregrine demo; product name and SEO point at AXL 300. */
function axl300ProductPayload() {
  const p = peregrineProductPayload();
  const useCaseDescAxl =
    'The AXL 300 is a high-performance quadcopter crafted for demanding aerial missions including BVLOS operations, surveillance, search and rescue, and mapping.';

  return {
    ...p,
    title: 'AXL 300',
    slug: 'axl-300',
    metaKeywords: 'AXL 300, drone, quadcopter, BVLOS, axldrone, carbon fiber, thermal camera',
    seo: {
      ...p.seo,
      metaTitle: 'AXL 300 | axl drone',
      metaDescription:
        'Sky’s Most Advanced Performer — AXL 300 quadcopter for industrial and professional missions.',
      canonicalURL: '/products/axl-300/',
    },
    hero: {
      ...p.hero,
      title: 'AXL 300',
      headingId: 'axl-300-hero-heading',
    },
    showcase: {
      ...p.showcase,
      watermarkText: 'AXL 300',
    },
    useCases: {
      ...p.useCases,
      featured: {
        ...p.useCases.featured,
        desc: useCaseDescAxl,
      },
      cases: (p.useCases.cases || []).map((c) => ({ ...c, desc: useCaseDescAxl })),
    },
    brochureCta: {
      ...p.brochureCta,
      headingId: 'axl-300-brochure-heading',
      title: 'Learn More About AXL 300?',
      brochureAlt: 'AXL 300 drone brochure cover',
    },
  };
}

module.exports = {
  peregrineProductPayload,
  axl300ProductPayload,
};
