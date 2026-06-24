"use client";

/**
 * Emergency rollback: this file is an exact copy of the pre-Strapi `ComponentPage.jsx`
 * (hardcoded marketing page). To restore without Strapi, set `NEXT_PUBLIC_COMPONENT_PAGE_STATIC=1`
 * in `.env` and use the App Router page, or import this component from a temporary route.
 *
 * Live URL is now `/component/component/` (slug `component`) unless you add more entries in Strapi.
 */

import MiniSubBanner from "@/components/component/MiniSubBanner";
import ProductIntro from "@/components/component/ProductIntro";
import IconFeatures from "@/components/modules/IconFeatures";
import SplitReveal from "@/components/home/SplitReveal";
import ProductShowcase from "@/components/component/ProductShowcase";
import BoxUseCases from "@/components/modules/BoxUseCases";
import SpecificationsBox from "@/components/component/SpecificationsBox";
import CTABanner from "@/components/modules/CTABanner";
import CTAOneViewBrochure from "@/components/modules/CTAOneViewBrochure";
import LogoSliderHeading from "@/components/modules/LogoSlider";

export default function ComponentPageHardcodedBackup() {
  const industryLogos = [
    { src: "/images/home/logos8.svg", alt: "industry 1" },
    { src: "/images/home/logos9.svg", alt: "industry 2" },
    { src: "/images/home/logos10.svg", alt: "industry 3" },
    { src: "/images/home/logos11.svg", alt: "industry 4" },
    { src: "/images/home/logos12.svg", alt: "industry 5" },
    { src: "/images/home/logos13.svg", alt: "industry 6" },
  ];
  const featureCards = [
    { title: "Mesh networking", icon: "/images/comp/icon1.png" },
    { title: "WPC certified", icon: "/images/comp/icon2.png" },
    { title: "Long-Range Transmission", icon: "/images/comp/icon3.png" },
    {
      title: "Brilliant HD 7-inch touchscreen display",
      icon: "/images/comp/icon4.png",
    },
    { title: "HD Video & Low Latency", icon: "/images/comp/icon5.png" },
    { title: "Secure data transfer", icon: "/images/comp/icon6.png" },
    {
      title: "Seamless connectivity with multiple interfaces",
      icon: "/images/comp/icon7.png",
    },
  ];

  const featuredUseCase = {
    title: "Threat Detection",
    desc: "Identify and assess potential threats in real time using continuous remote monitoring, live video feeds, and actionable aerial intelligence beyond visual range..",
    image: "/images/comp/case1.jpg",
  };

  const boxUseCases = [
    {
      title: "Field Survey",
      desc: "Execute large-scale surveys with precision control, capturing high-resolution data and insights across extended distances for accurate analysis and planning.",
      image: "/images/comp/case2.jpg",
    },
    {
      title: "Disaster & Rescue Management",
      desc: "Support critical response efforts with real-time visuals, remote navigation, and coordinated control to improve speed, safety, and situational awareness.",
      image: "/images/comp/case3.jpg",
    },
    {
      title: "Industrial Equipment Control",
      desc: "Monitor, inspect, and assist in managing critical infrastructure remotely, ensuring operational efficiency and safety through continuous real-time insights.",
      image: "/images/comp/case4.jpg",
    },
    {
      title: "Border Surveillance ",
      desc: "Enable persistent surveillance of sensitive areas with long-range control, live tracking, and instant alerts to ensure security across vast regions.",
      image: "/images/comp/case5.jpg",
    },
  ];

  const specificationGroups = [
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
        [
          "Onboard Cameras",
          "4K Night Vision Gimbal Camera with 6X Digital Zoom",
        ],
        ["Image Resolution", "720p@30fps, 1080p@30/60fps"],
        [
          "Video/Photo Output Formats",
          "MP4, MOV (MPEG-4 AVC/H.264), JPEG, DNG",
        ],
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
        [
          "Obstacle Sensors",
          "Optical Flow Sensor / Ground Distance Sensor",
        ],
        ["Power System", "6S Lithium Polymer Battery"],
        ["Propulsion", "BLDC Motor & Nylon Fiber Propeller"],
      ],
    },
  ];

  return (
    <main className="component-page">
      <MiniSubBanner />
      <ProductIntro
        introItems={[
          {
            subHead: "Low latency. long range. mission ready",
            heading: "A New Standard in Drone Control",
            desc:
              "axl OneView is the latest and the most advanced Remote Controller available in the market with an impressive range of 15 km of real-time video transmission and control in high-definition with low latency. Its advanced processor and integration with the custom-developed Drone Operating System (axlDOS) ensure clear images and extended operational range, even in challenging environments. The system supports seamless but encrypted data transmission via multiple interfaces, including HDMI, WLAN & USB.",
          },
        ]}
        mediaCards={[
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
        ]}
      />
      <IconFeatures items={featureCards} />
      <SplitReveal as="div" className="splitextcreative" showHeading={false}>
        Engineered to the highest standards of security and safety,{" "}
        <span className="highlight">axl OneView features digitally signed</span>{" "}
        firmware and advanced encryption protocols, ensuring secure, reliable,
        and efficient operation in every mission
      </SplitReveal>
      <ProductShowcase
        parallax
        view360={{
          folder: "/images/comp360/",
          filenameX: "view{index}.png",
          amountX: 10,
        }}
      />
      <BoxUseCases featured={featuredUseCase} cases={boxUseCases} />
      <SpecificationsBox groups={specificationGroups} />
      <CTAOneViewBrochure
        headingId="axl-oneview-brochure-heading"
        title="Learn More About axl OneView?"
        brochureSrc="/images/comp/book.png"
        brochureAlt="axl OneView brochure cover"
        brochurePdfHref="/documents/axl-oneview-brochure.pdf"
        brochureDownloadFilename="axl-oneview-brochure.pdf"
        downloadButtonText="Download Brochure"
      />
      <CTABanner />
      <LogoSliderHeading
        showHeading={false}
        logos={industryLogos}
        className="industry-slider"
      />
    </main>
  );
}
