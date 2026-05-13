'use strict';

/**
 * Text-first default payload for the legacy axl OneView component landing page.
 * Matches `ComponentPage.HARDCODED-BACKUP.jsx` / `componentPageStaticBackup.js` copy;
 * media fields are omitted so editors upload images in Strapi later.
 */

const INTRO_DESC =
  'axl OneView is the latest and the most advanced Remote Controller available in the market with an impressive range of 15 km of real-time video transmission and control in high-definition with low latency. Its advanced processor and integration with the custom-developed Drone Operating System (axlDOS) ensure clear images and extended operational range, even in challenging environments. The system supports seamless but encrypted data transmission via multiple interfaces, including HDMI, WLAN & USB.';

const USE_CASE_DESC =
  'Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power';

function oneviewComponentPagePayload() {
  const iconTitles = [
    'Mesh networking',
    'WPC certified',
    'Long-Range Transmission',
    'Brilliant HD 7-inch touchscreen display',
    'HD Video & Low Latency',
    'Secure data transfer',
    'Seamless connectivity with multiple interfaces',
  ];

  return {
    title: 'axl OneView',
    slug: 'component',
    metaKeywords: 'axl OneView, remote controller, BVLOS, WPC, axldrone',
    seo: {
      metaTitle: 'axl OneView | axl drone',
      metaDescription:
        'India’s First WPC Certified Remote Controller — 15 km HD video and control with low latency.',
      canonicalURL: '/component/component/',
    },
    hero: {
      title: 'axl OneView',
      bannerLead: 'India’s First WPC Certified Remote Controller',
      headingId: 'mini-sub-banner-heading',
      titleTag: 'h1',
    },
    pageIntro: {
      subHead: 'Low latency. long range. mission ready',
      heading: 'A New Standard in Drone Control',
      description: INTRO_DESC,
    },
    iconFeatures: iconTitles.map((title) => ({ title })),
    splitReveal: {
      showHeading: false,
      className: 'splitextcreative',
      extraClass: '',
      asTag: 'div',
      splitBefore: 'Engineered to the highest standards of security and safety, ',
      splitHighlight: 'axl OneView features digitally signed',
      splitAfter:
        'firmware and advanced encryption protocols, ensuring secure, reliable, and efficient operation in every mission',
    },
    showcase: {
      extraClass: 'dark-product-showcase',
      watermarkText: '',
      parallax: true,
      view360: {
        folder: '/images/comp360/',
        filenameX: 'view{index}.png',
        amountX: 10,
      },
    },
    useCases: {
      introHeading: 'Designed For\u00a0BVLOS Operations',
      introDesc: USE_CASE_DESC,
      featured: {
        title: 'Threat Detection',
        desc:
          'Identify and assess potential threats in real time using continuous remote monitoring, live video feeds, and actionable aerial intelligence beyond visual range..',
      },
      cases: [
        {
          title: 'Field Survey',
          desc:
            'Execute large-scale surveys with precision control, capturing high-resolution data and insights across extended distances for accurate analysis and planning.',
        },
        {
          title: 'Disaster & Rescue Management',
          desc:
            'Support critical response efforts with real-time visuals, remote navigation, and coordinated control to improve speed, safety, and situational awareness.',
        },
        {
          title: 'Industrial Equipment Control',
          desc:
            'Monitor, inspect, and assist in managing critical infrastructure remotely, ensuring operational efficiency and safety through continuous real-time insights.',
        },
        {
          title: 'Border Surveillance\u00a0',
          desc:
            'Enable persistent surveillance of sensitive areas with long-range control, live tracking, and instant alerts to ensure security across vast regions.',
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
      headingId: 'axl-oneview-brochure-heading',
      title: 'Learn More About axl OneView?',
      brochurePdfUrl: '/documents/axl-oneview-brochure.pdf',
      brochureDownloadFilename: 'axl-oneview-brochure.pdf',
      downloadButtonText: 'Download Brochure',
    },
    ctaBanner: {
      titleLine1: 'Ready To Get Started ',
      titleLine2: 'With Axldrone',
      description: 'Our team is ready to help you. Get in touch with us now!',
      button: {
        text: 'Request a Quote',
        link: '#',
        openInNewTab: false,
      },
    },
  };
}

module.exports = { oneviewComponentPagePayload };
