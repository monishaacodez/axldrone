"use client";

import AboutBanner from "@/components/about/AboutBanner";
import ImageBanner from "@/components/component/ImageBanner";
import ThreeColumnGrid from "@/components/industry/ThreeColumnGrid";
import GlobalPresenceMap from "@/components/about/GlobalPresenceMap";
import StatsCounterGrid from "@/components/about/StatsCounterGrid";
import StackedCards from "@/components/about/StackedCards";
import OurStory from "@/components/about/OurStory";

export default function AboutPage() {
  const aboutBannerData = {
    heading: "Defining the Future of Industrial Aerial Innovat",
    lead:
      "Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power inspections, mapping, surveillance, and scalable aerial operations.",
    year: "2017",
    highlight: {
      heading: "Trusted Leader Since 2017",
      body: "For over 10 years, we build advanced drone ecosystems, integrating hardware and software to deliver reliable aerial solutions worldwide.",
    },
  };

  const ourStoryData = {
    label: "OUR STORY",
    top: {
      heading:
        "End-to-end drone solutions tailored for the world's most demanding industrial operations",
      highlightText: "world's most demanding",
      intro:
        "For over 10 years, we have been a trusted leader in technology solutions, specializing in integrations and automations across diverse industries and businesses worldwide. Our deep expertise in optimizing operations through smart software solutions—combined with invaluable insights from our customers—led us to expand into advanced hardware electronics. Today, we design and manufacture state-of-the-art RFID systems, high-precision GPS devices, drones, remote controls, and IoT solutions, delivering seamless connectivity and immense possibilities. Our journey is driven by a commitment to excellence, reliability, and future-ready technology, empowering businesses to work smarter, faster, and more efficiently.",
    },
    bottom: {
      image: {
        src: "/images/about/story.jpg",
        alt: "AXL Drone team collaborating in the office",
      },
      paragraphIds: ["story-p1", "story-p2"],
      paragraphs: [
        "At the forefront of industrial drone technology, axldrone sets the standard with purpose-built aerial platforms, state-of-the-art avionics, and intelligent ground control solutions. Backed by over a decade of global R&D and mission-proven expertise, every system reflects our unwavering commitment to performance, reliability, and innovation. From design to deployment, axldrone delivers elite, end-to-end drone solutions tailored for the world's most demanding industrial operations.",
        "We don't just build drones — we engineer the entire ecosystem. From GPS modules and remote controllers to our own operating system and integrated platform, we design and develop every layer of the technology stack. This holistic approach enables us to unlock endless possibilities and deliver seamless performance across diverse applications.",
      ],
    },
  };
  const stackedCardsData = {
    headingBlock: {
      align: "left",
      items: [
        {
          heading: "Why axl Drone",
          desc: "Transform your vision into flight. Leverage our industrial-grade flight controllers, carbon-fiber frames, and high-efficiency motors to engineer a custom drone built for your specific mission",
        },
      ],
    },
    cards: [
      {
        id: "own-ecosystem",
        heading: "Own Ecosystem",
        body: "We don't just build drones — we engineer the entire ecosystem. From GPS modules and remote controllers to our own operating system and integrated platform, we design and develop every layer of the technology stack. This holistic approach enables us to unlock endless possibilities and deliver seamless performance across diverse applications.",
        image: {
          src: "/images/about/card1.jpg",
          alt: "Drone components and motor assembly",
        },
      },
      {
        id: "built-in-house",
        heading: "Built In-House",
        body: "We don’t rely on fragmented systems. From flight controllers and GPS modules to software and analytics platforms, AXL Drone builds everything in-house. This unified ecosystem ensures seamless integration, superior reliability, and unmatched performance across industries empowering businesses with scalable, future-ready drone solutions tailored for complex operational needs.",
        image: {
          src: "/images/about/card2.jpg",
          alt: "Engineering team working in the workshop",
        },
      },
      {
        id: "scalable-solutions",
        heading: "Scalable Solutions",
        body: "Whether it's agriculture, infrastructure, surveillance, or mapping, AXL Drone offers adaptable solutions for diverse applications. Our modular design and intelligent platform enable easy customization and upgrades, ensuring long-term value. As your operations grow, our technology evolves with you—delivering performance, flexibility, and reliability at every stage.",
        image: {
          src: "/images/about/card3.jpg",
          alt: "Wind turbine in open landscape",
        },
      },
      {
        id: "scalable-solutions-2",
        heading: "Scalable Solutions 2",
        body: "Whether it's agriculture, infrastructure, surveillance, or mapping, AXL Drone offers adaptable solutions for diverse applications. Our modular design and intelligent platform enable easy customization and upgrades, ensuring long-term value. As your operations grow, our technology evolves with you—delivering performance, flexibility, and reliability at every stage.Whether it's agriculture, infrastructure, surveillance, or mapping, AXL Drone offers adaptable solutions for diverse applications. Our modular design and intelligent platform enable easy customization and upgrades, ensuring long-term value. As your operations grow, our technology evolves with you—delivering performance, flexibility, and reliability at every stage.",
        image: {
          src: "/images/about/card3.jpg",
          alt: "Wind turbine in open landscape",
        },
      },
    ],
  };

  const threeColumnGridData = {
    headingBlock: {
      align: "center",
      items: [
        {
          heading: "Where Innovation Takes Flight",
          desc: "From our headquarters to advanced manufacturing units and a dedicated global support center, AXL Drone operates as a unified ecosystem - designing, building, and supporting cutting-edge drone technology worldwide.",
        },
      ],
    },
    cards: [
      {
        image: "/images/about/col1.png",
        largeTitle:
          "axldrone Headquarters",
        place: "Kochi, Kerala",
        description:"Where innovation begins and advanced drone systems are engineered",
        link: "#",
      },
  
      {
        image: "/images/about/col2.png",
        largeTitle:
          "axldrone Manufacturing Unit",
        place: "Palakkad, Kerala",
        description:"Precision-built drones manufactured with quality, efficiency, and scalability",
        link: "#",
      },
  
      {
        image: "/images/about/col3.png",
        largeTitle:
          "Global Support Centre",
        place: "Calicut, Kerala",
        description:"Dedicated global support ensuring seamless operations and customer success",
        link: "#",
      },
    ],
  };
  
  return (
    
    <main className="about-page">
      <AboutBanner data={aboutBannerData} />
      <ImageBanner
        noContainer
        parallax
        data={{
          image: "/images/about/image-banner.png",
          alt: "AXL Drone team working in a modern office",
        }}
      />
      <GlobalPresenceMap />
      <StatsCounterGrid />
      <OurStory data={ourStoryData} />
      <StackedCards data={stackedCardsData} />
      <ThreeColumnGrid data={threeColumnGridData} />
    </main>
  );
}


