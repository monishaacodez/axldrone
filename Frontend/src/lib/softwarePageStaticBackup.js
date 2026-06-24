/**
 * Backup of the pre-CMS Software page (formerly hardcoded in `pages/SoftwarePage.jsx`).
 * Used as reference for Strapi seed content — not used as a runtime fallback when CMS fails.
 */

export const SOFTWARE_PAGE_STATIC_BACKUP = {
  version: 1,
  source: "SoftwarePage.jsx pre-Strapi",
  blocks: [
    {
      __component: "blocks.software-app-intro",
      block: {
        logo: "/images/software/logo1.png",
        logoAlt: "App logo",
        introLine:
          "A comprehensive app that helps to track the {Drone, Flight} activities, Log and Compliance",
        appStoreLabel: "Get the app on",
        appStoreLink: "#",
        playStoreLink: "#",
        appStoreImage: "/images/software/store1.png",
        playStoreImage: "/images/software/store2.png",
        appStoreBadgeAlt: "Download on App Store",
        playStoreBadgeAlt: "Get it on Google Play",
        phoneImage: "/images/software/bannerview.png",
        phoneImageAlt: "Phone mockup",
        backgroundMarqueeText: "THE PLATFORM",
        videoThumbnail: "/images/software/popup-bg.png",
        videoThumbnailAlt: "Platform video",
        videoPreviewLabel: "Take a Platform Tour",
        playIcon: "/images/software/play1.png",
        playIconAlt: "Play",
        platformTitle: "Redefining the Flying Experience ",
        platformDescription:
          "axlviman is a powerful mobile application designed to simplify and enhance drone operations. Built to elevate the user experience, it offers a comprehensive suite of features for planning, managing, and executing drone missions—whether you're a beginner or a seasoned operator. With integrated project tracking, flight planning tools, and real-time access to DGCA regulations and compliance guidelines, axlviman ensures safe, efficient, and fully compliant",
        videoUrl: "/images/home/story1.mp4",
      },
    },
    {
      __component: "blocks.software-audience-section",
      block: {
        heading: "Who Is It For?",
        descriptionPlain:
          "For individuals and teams seeking a smarter, more streamlined way to plan, manage, and execute drone missions with clarity, control, and confidence.",
        items: [
          { title: "Recreational use of drones", icon: "/images/comp/icon1.png", iconAlt: "" },
          {
            title: "Amateurs and semi-professionals operating drones",
            icon: "/images/comp/icon2.png",
            iconAlt: "",
          },
          {
            title: "Professionals and Industrial users handling specialized activities and tasks",
            icon: "/images/comp/icon3.png",
            iconAlt: "",
          },
        ],
        sideImage: "/images/software/about.png",
        sideImageAlt: "Hand holding phone",
      },
    },
    {
      __component: "blocks.software-page-features-section",
      block: {
        heading: "Features",
        descriptionPlain: "",
        items: [
          {
            title: "Registration and Tracking ",
            desc: "Easily register your drones, track every flight, and keep all project records at your fingertips.",
            icon: "/images/product/feat1.png",
            iconAlt: "",
          },
          {
            title: "Flight Planning",
            desc: "Plan smarter with precise waypoints, altitude settings, and geofencing to avoid restricted zones.",
            icon: "/images/product/feat2.png",
            iconAlt: "",
          },
          {
            title: "Pre-flight Checks",
            desc: "Ensure safe missions with automated battery, firmware, and compliance checks before takeoff.",
            icon: "/images/product/feat3.png",
            iconAlt: "",
          },
          {
            title: "Data Management",
            desc: "Plan smarter with precise waypoints, altitude settings, and geofencing to avoid restricted zones.",
            icon: "/images/product/feat4.png",
            iconAlt: "",
          },
          {
            title: "Data Visualization and Reports",
            desc: "Ensure safe missions with automated battery, firmware, and compliance checks before takeoff.",
            icon: "/images/product/feat5.png",
            iconAlt: "",
          },
          {
            title: "AI-Powered Weather Integration",
            desc: "Get real-time weather updates, instant alerts, and the best flight time recommendations.",
            icon: "/images/product/feat6.png",
            iconAlt: "",
          },
          {
            title: "Reminders & Notifications",
            desc: "Stay ahead with custom alerts and automated reminders for every project.",
            icon: "/images/product/feat7.png",
            iconAlt: "",
          },
          {
            title: "Incident Management",
            desc: "Effortlessly track every drone's flight status and live logs to stay fully compliant and in control.",
            icon: "/images/product/feat8.png",
            iconAlt: "",
          },
          {
            title: "Historical Data and Reports",
            desc: "Access a complete mission history with detailed records of projects, pilots, drones, and locations.",
            icon: "/images/product/feat9.png",
            iconAlt: "",
          },
          {
            title: "Track & Record",
            desc: "Keep all drone data, pilot profiles, and license validations in one place while mapping responsibilities clearly.",
            icon: "/images/product/feat10.png",
            iconAlt: "",
          },
          {
            title: "Project Management",
            desc: "Plan smarter with GPS-based location tracking, detailed project records, and automatic reminders for upcoming missions.",
            icon: "/images/product/feat11.png",
            iconAlt: "",
          },
        ],
      },
    },
    {
      __component: "blocks.software-app-launch-banner",
      block: {
        title: "Axl Viman Is Now",
        highlight: "Available",
        extraText: "On",
        image: "/images/software/graphic1.png",
        imageAlt: "Axl Viman Is Now Available On",
        appStoreLink: "#",
        playStoreLink: "#",
        appStoreImage: "/images/software/store1.png",
        playStoreImage: "/images/software/store2.png",
        appStoreBadgeAlt: "Download on App Store",
        playStoreBadgeAlt: "Get it on Google Play",
        downloadButton: {
          type: "border-btn",
          text: "Download Now",
          link: "#",
          openInNewTab: false,
        },
      },
    },
    {
      __component: "blocks.split-reveal-section",
      block: {
        subHead: "",
        headlineText:
          "Axl Viman brings together intelligent planning, real-time compliance, and seamless control to simplify modern drone operations. {Whether you're managing a single mission or scaling} enterprise workflows, it ensures every flight is efficient, reliable, and executed with confidence.",
        description: "",
      },
    },
  ],
};

/** Same shape as `prepareSoftwarePageData` output — for tests or tooling only (not a live CMS fallback). */
export function getDefaultSoftwarePagePayload() {
  return { blocks: SOFTWARE_PAGE_STATIC_BACKUP.blocks };
}
