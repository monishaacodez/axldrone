/**
 * Frozen snapshot of the former hardcoded component landing page (pre-Strapi).
 * Used when `NEXT_PUBLIC_COMPONENT_PAGE_STATIC=1` to force this payload without calling the API.
 * Default public URL: `/component/component/` (see `app/component/[slug]/page.js`).
 */
export const STATIC_COMPONENT_PAGE_VIEW = {
  title: "axl OneView",
  slug: "component",
  metaKeywords: "",
  customCss: "",
  seo: null,
  hero: {
    title: "axl OneView",
    bannerLead: "India’s First WPC Certified Remote Controller",
    image: { src: "/images/comp/banner.png", width: 664, height: 586, alt: "" },
    actions: [
      {
        type: "border-btn",
        text: "Buy Now",
        link: "#",
        variant: "orange-border arrow-btn-blk",
        openInNewTab: false,
      },
    ],
    headingId: "mini-sub-banner-heading",
    titleTag: "h1",
  },
  pageIntro: {
    parallax: true,
    introItems: [
      {
        subHead: "Low latency. long range. mission ready",
        heading: "A New Standard in Drone Control",
        desc:
          "axl OneView is the latest and the most advanced Remote Controller available in the market with an impressive range of 15 km of real-time video transmission and control in high-definition with low latency. Its advanced processor and integration with the custom-developed Drone Operating System (axlDOS) ensure clear images and extended operational range, even in challenging environments. The system supports seamless but encrypted data transmission via multiple interfaces, including HDMI, WLAN & USB.",
      },
    ],
    mediaCards: [
      {
        src: "/images/comp/control1.jpg",
        alt: "axl OneView controller view1",
        width: 517,
        height: 382,
      },
      {
        src: "/images/comp/control2.png",
        alt: "axl OneView controller view2",
        width: 517,
        height: 382,
      },
    ],
  },
  iconFeatures: [
    { title: "Mesh networking", icon: "/images/comp/icon1.png", iconAlt: "Mesh networking" },
    { title: "WPC certified", icon: "/images/comp/icon2.png", iconAlt: "WPC certified" },
    {
      title: "Long-Range Transmission",
      icon: "/images/comp/icon3.png",
      iconAlt: "Long-Range Transmission",
    },
    {
      title: "Brilliant HD 7-inch touchscreen display",
      icon: "/images/comp/icon4.png",
      iconAlt: "Brilliant HD 7-inch touchscreen display",
    },
    {
      title: "HD Video & Low Latency",
      icon: "/images/comp/icon5.png",
      iconAlt: "HD Video & Low Latency",
    },
    {
      title: "Secure data transfer",
      icon: "/images/comp/icon6.png",
      iconAlt: "Secure data transfer",
    },
    {
      title: "Seamless connectivity with multiple interfaces",
      icon: "/images/comp/icon7.png",
      iconAlt: "Seamless connectivity with multiple interfaces",
    },
  ],
  splitReveal: {
    showHeading: false,
    asTag: "div",
    headlineText:
      "Engineered to the highest standards of security and safety, {axl OneView features digitally signed} firmware and advanced encryption protocols, ensuring secure, reliable, and efficient operation in every mission",
  },
  showcase: {
    watermarkText: "",
    parallax: true,
    enable360: true,
    view360: {
      folder: "/images/comp360/",
      filenameX: "view{index}.png",
      amountX: 10,
    },
  },
  useCases: {
    introHeading: "Designed For\u00a0BVLOS Operations",
    introDesc:
      "Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power",
    featured: {
      title: "Threat Detection",
      desc: "Identify and assess potential threats in real time using continuous remote monitoring, live video feeds, and actionable aerial intelligence beyond visual range..",
      image: "/images/comp/case1.jpg",
      imageAlt: "Threat detection use case",
    },
    cases: [
      {
        title: "Field Survey",
        desc: "Execute large-scale surveys with precision control, capturing high-resolution data and insights across extended distances for accurate analysis and planning.",
        image: "/images/comp/case2.jpg",
        imageAlt: "Field survey use case",
      },
      {
        title: "Disaster & Rescue Management",
        desc: "Support critical response efforts with real-time visuals, remote navigation, and coordinated control to improve speed, safety, and situational awareness.",
        image: "/images/comp/case3.jpg",
        imageAlt: "Disaster and rescue management use case",
      },
      {
        title: "Industrial Equipment Control",
        desc: "Monitor, inspect, and assist in managing critical infrastructure remotely, ensuring operational efficiency and safety through continuous real-time insights.",
        image: "/images/comp/case4.jpg",
        imageAlt: "Industrial equipment control use case",
      },
      {
        title: "Border Surveillance\u00a0",
        desc: "Enable persistent surveillance of sensitive areas with long-range control, live tracking, and instant alerts to ensure security across vast regions.",
        image: "/images/comp/case5.jpg",
        imageAlt: "Border surveillance use case",
      },
    ],
  },
  specifications: {
    introHeading: "Specifications",
    introDesc: "Quadcopter · Carbon Fibre, ABS & Aluminum",
    groups: [
      {
        title: "General",
        rows: [
          ["Weight", "5.07 lbs (2300 g)"],
          ["Frame Construction", "Carbon Fibre, ABS & Aluminum"],
          ["Frame Configuration", "Frame Configuration"],
          ["Screen Size", "7 inch"],
        ],
      },
      {
        title: "Performance",
        rows: [
          ["Endurance", "45 minutes"],
          ["Range", "15 Kms"],
          ["Max Cruising Speed", "15 m/s (~54 km/h)"],
          ["Transmission Distance", "15 Kms"],
        ],
      },
      {
        title: "Camera & Video",
        rows: [
          ["Onboard Cameras", "4K Night Vision Gimbal Camera with 6X Digital Zoom"],
          ["Image Resolution", "720p@30fps, 1080p@30/60fps"],
          ["Video/Photo Output Formats", "MP4, MOV (MPEG-4 AVC/H.264), JPEG, DNG"],
        ],
      },
      {
        title: "Storage & Connectivity",
        rows: [
          ["Internal Storage", "64 GB (Expandable)"],
          ["Supported SD Cards", "MicroSD Class 10 up to 128GB"],
          ["Control", "axl Radio Controller"],
        ],
      },
      {
        title: "Systems",
        rows: [
          ["Positioning", "GNSS (Global Navigation Satellite System)"],
          ["Obstacle Sensors", "Optical Flow Sensor / Ground Distance Sensor"],
          ["Power System", "6S Lithium Polymer Battery"],
          ["Propulsion", "BLDC Motor & Nylon Fiber Propeller"],
        ],
      },
    ],
  },
  brochureCta: {
    headingId: "axl-oneview-brochure-heading",
    title: "Learn More About axl OneView?",
    brochureSrc: "/images/comp/book.png",
    brochureAlt: "axl OneView brochure cover",
    brochurePdfHref: "/documents/axl-oneview-brochure.pdf",
    brochureDownloadFilename: "axl-oneview-brochure.pdf",
    downloadButtonText: "Download Brochure",
  },
  ctaBanner: {
    titleLine1: "Ready To Get Started ",
    titleLine2: "With Axldrone",
    description: "Our team is ready to help you. Get in touch with us now!",
    button: {
      type: "border-btn",
      text: "Request a Quote",
      link: "#",
      variant: "orange-border arrow-btn-blk",
      openInNewTab: false,
    },
  },
  logoSlider: {
    logos: [
      { src: "/images/home/logos8.svg", alt: "Industry partner logo 1" },
      { src: "/images/home/logos9.svg", alt: "Industry partner logo 2" },
      { src: "/images/home/logos10.svg", alt: "Industry partner logo 3" },
      { src: "/images/home/logos11.svg", alt: "Industry partner logo 4" },
      { src: "/images/home/logos12.svg", alt: "Industry partner logo 5" },
      { src: "/images/home/logos13.svg", alt: "Industry partner logo 6" },
    ],
  },
};
