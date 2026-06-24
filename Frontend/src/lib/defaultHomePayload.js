/**
 * Fallback homepage payload when Strapi is unreachable — mirrors previous static HomePage content.
 */

export const DEFAULT_HERO_SLIDES = [
  {
    type: "video",
    src: "/images/home/video2.mp4",
    poster: "/images/home/hero-poster.png",
    title: "Peregrine",
    desc: "Sturdy, long-lasting Carbon Fiber Quadcopter Airframe, crafted with precision and passion.",
    bannerImageAlt: "Peregrine hero visual",
    posterImageAlt: "Peregrine hero poster",
    btn1: { text: "Explore Peregrine", link: "#" },
    btn2: { text: "Buy Now", link: "#" },
  },
  {
    type: "video",
    src: "/images/home/video2.mp4",
    poster: "/images/home/hero-poster.png",
    title: "F400",
    desc: "Quiet Strength. Relentless Performance",
    bannerImageAlt: "F400 hero visual",
    posterImageAlt: "F400 hero poster",
    btn1: { text: "Explore F400", link: "#" },
    btn2: { text: "Buy Now", link: "#" },
  },
  {
    type: "video",
    src: "/images/home/video2.mp4",
    poster: "/images/home/hero-poster.png",
    title: "axl 30",
    desc: "Designed for Adventurers. Built by You",
    bannerImageAlt: "axl 30 hero visual",
    posterImageAlt: "axl 30 hero poster",
    btn1: { text: "Explore axl 30", link: "#" },
    btn2: { text: "Buy Now", link: "#" },
  },
];

export function getDefaultHomePayload() {
  return {
    heroSlides: DEFAULT_HERO_SLIDES,
    blocks: [
      {
        __component: "blocks.split-reveal-section",
        block: {
          subHead: "",
          headlineText:
            "axldrone is a leader in industrial drone solutions, {offering purpose-built drones}, Powerfill avionics, and advanced ground control software. Backed by more than a decade of global R&D and project execution experience",
          description: "",
        },
      },
      { __component: "blocks.our-drones", block: {} },
      { __component: "blocks.solutions-section", block: {} },
      { __component: "blocks.build-section", block: {} },
      { __component: "blocks.drone-components-section", block: {} },
      { __component: "blocks.software-features-section", block: {} },
      {
        __component: "blocks.story-section",
        block: {
          slides: [
            {
              tabLabel:
                "{TKM Logistics} made their complex journey efficient by integration of axldrones' advanced tracking services throughout the project",
              video: "/images/home/story1.mp4",
            },
            {
              tabLabel:
                "{SkyBuild} transformed their large-scale operations efficiently by adopting axldrones precision mapping solutions",
              video: "/images/home/video2.mp4",
            },
            {
              tabLabel:
                "{GeoStruct} improved project visibility significantly by leveraging axldrones’ intelligent monitoring systems throughout the lifecycle",
              video: "/images/home/story1.mp4",
            },
            {
              tabLabel:
                "{InfraCore} streamlined their workflow processes efficiently by implementing axldrones’ real-time aerial analytics",
              video: "/images/home/video2.mp4",
            },
          ],
        },
      },
      {
        __component: "blocks.testimonials-section",
        block: {
          items: [
            {
              quote:
                "I am pleased to share my strong endorsement of the drone components supplied by axldrone. Their products are truly world-class and have consistently delivered the desired operational outcomes on the ground across recent projects.",
              name: "Lt Col Narendra Tripathi (Retd)",
              role: "Co-Founder & CEO / Zenerative Minds",
              image: "/images/home/user1.jpg",
            },
            {
              quote:
                "axldrone has consistently delivered reliable and high-performance drone systems in real-world mission environments. Their engineering quality and operational stability have significantly improved our deployment efficiency across multiple projects.",
              name: "Arjun Nair",
              role: "Operations Lead / SkyTech Solutions",
              image: "/images/home/user2.jpg",
            },
            {
              quote: "Reliable and precise systems for industrial use.",
              name: "Meera Iyer",
              role: "Project Manager / AeroWorks Pvt Ltd",
              image: "/images/home/user3.jpg",
            },
            {
              quote:
                "The seamless integration and strong engineering behind axldrone products helped us optimize performance and reduce operational downtime. Their support team was also highly responsive throughout the process.",
              name: "Rahul Verma",
              role: "Technical Head / DroneCorp India",
              image: "/images/home/user4.jpg",
            },
            {
              quote: "Consistent results across deployments.",
              name: "Karthik Reddy",
              role: "CTO / AeroDynamics Pvt Ltd",
              image: "/images/home/user5.jpg",
            },
            {
              quote:
                "axldrone offers scalable and efficient drone solutions that align perfectly with modern operational requirements. Their technology enabled us to enhance productivity and maintain reliability across projects.",
              name: "Priya Nair",
              role: "Program Manager / SkyGrid Systems",
              image: "/images/home/user6.jpg",
            },
            {
              quote:
                "From performance to support, axldrone exceeded expectations in every area. Their systems are robust, future-ready, and designed to deliver consistent outcomes in demanding environments.",
              name: "Vikram Singh",
              role: "Lead Engineer / Falcon Robotics",
              image: "/images/home/user7.jpg",
            },
          ],
        },
      },
      {
        __component: "blocks.partner-logos-section",
        block: {
          title: "Don’t Just Take Our Word for It",
          desc: "See how industry leaders trust our drone solutions to deliver precision, efficiency, and real impact across projects worldwide.",
          logos: [
            { src: "/images/home/logos1.svg", alt: "Partner 1" },
            { src: "/images/home/logos2.svg", alt: "Partner 2" },
            { src: "/images/home/logos3.svg", alt: "Partner 3" },
            { src: "/images/home/logos4.svg", alt: "Partner 4" },
            { src: "/images/home/logos5.svg", alt: "Partner 5" },
            { src: "/images/home/logos6.svg", alt: "Partner 6" },
            { src: "/images/home/logos7.svg", alt: "Partner 7" },
            { src: "/images/home/logos1.svg", alt: "Partner 1" },
            { src: "/images/home/logos2.svg", alt: "Partner 2" },
            { src: "/images/home/logos3.svg", alt: "Partner 3" },
            { src: "/images/home/logos4.svg", alt: "Partner 4" },
            { src: "/images/home/logos5.svg", alt: "Partner 5" },
            { src: "/images/home/logos6.svg", alt: "Partner 6" },
            { src: "/images/home/logos7.svg", alt: "Partner 7" },
          ],
        },
      },
      { __component: "blocks.news-section", block: {} },
      {
        __component: "blocks.faq-section",
        block: {
          title: "FAQs",
          desc: "Quick answers to common questions about axldrone solutions",
          ctaTitle: "Still have a question?",
          ctaDescription:
            "Talk to our drone experts for free. click below to schedule your consultation",
          ctaButtonText: "Contact Us",
          ctaButtonLink: "/contact",
          items: [
            {
              question: "What industries can benefit from axldrone solutions?",
              answer:
                "axldrone solutions serve industries such as infrastructure, agriculture, mining, energy, and security. Our drones enable advanced aerial data collection, automation, and real-time insights for efficient operations.",
            },
            {
              question: "What makes axldrone different from other drone companies?",
              answer:
                "axldrone provides end-to-end solutions combining high-performance drones, intelligent software, and analytics. Our focus on industrial use cases and customization sets us apart from generic drone providers.",
            },
            {
              question: "Does axldrone provide autonomous drone operations?",
              answer:
                "Yes, axldrone offers fully autonomous drone systems with AI-powered navigation, mission planning, and automated data capture for complex industrial environments.",
            },
            {
              question: "What software platforms are included with axldrone solutions?",
              answer:
                "Our ecosystem includes mission planning tools, fleet management systems, and advanced analytics dashboards that provide actionable insights from collected aerial data.",
            },
            {
              question: "Can axldrone solutions be customized for specific projects?",
              answer:
                "Absolutely. We design and configure drone systems based on project-specific requirements, including payload customization, flight parameters, and data processing workflows.",
            },
            {
              question: "How does axldrone ensure data accuracy and reliability?",
              answer:
                "We use high-precision sensors, advanced calibration techniques, and AI-based validation processes to ensure accurate, reliable, and consistent data outputs across all missions.",
            },
          ],
        },
      },
      {
        __component: "blocks.industry-logos-section",
        block: {
          logos: [
            { src: "/images/home/logos8.svg", alt: "industry 1" },
            { src: "/images/home/logos9.svg", alt: "industry 2" },
            { src: "/images/home/logos10.svg", alt: "industry 3" },
            { src: "/images/home/logos11.svg", alt: "industry 4" },
            { src: "/images/home/logos12.svg", alt: "industry 5" },
            { src: "/images/home/logos13.svg", alt: "industry 6" },
          ],
        },
      },
    ],
  };
}
