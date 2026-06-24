"use client";

import MiniSubBanner from "@/components/component/MiniSubBanner";
import ProductIntro from "@/components/component/ProductIntro";
import IconFeatures from "@/components/modules/IconFeatures";
import ProductShowcase from "@/components/component/ProductShowcase";
import BoxUseCases from "@/components/modules/BoxUseCases";
import SpecificationsWithDownload from "@/components/component/SpecificationsWithDownload";
import CTABanner from "@/components/modules/CTABanner";
import LogoSliderHeading from "@/components/modules/LogoSlider";

export default function AxlEverflyPage() {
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
    
  ];

  const boxUseCases = [
    {
      title: "RC Cars",
      desc: "Execute large-scale surveys with precision control, capturing high-resolution data and insights across extended distances for accurate analysis and planning.",
      image: "/images/axl/case1.jpg",
    },
    {
      title: "Drones",
      desc: "Support critical response efforts with real-time visuals, remote navigation, and coordinated control to improve speed, safety, and situational awareness.",
      image: "/images/axl/case2.jpg",
    },
  ];
  
  const specificationTabs = [
    {
      label: "35000mAh 6S",
      image: "/images/axl/spec1.png",
      description: "Designed for precision-driven applications, the axl everfly 35000mAh 6S LiPo battery offers optimal energy density, lightweight construction, and consistent power delivery for mission-critical operations. ",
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
      ],
      
      brochure: {
        headingId: "axLearn More About axl Everfly?",
        title: "Learn More About axl Everfly?",
        actions: [
          {
            type: "border-btn",
            text: "Download Brochure",
            link: "/documents/axl30-brochure.pdf",
            variant: "orange-border file-download",
            download: "axl-everfly-brochure.pdf",
          },
        ],
      },
    },

    {
      label: "35000mAh 12S",
      image: "/images/comp360/view1.png",
      description: "axl 30L Drone Kit features a foldable frame configuration designed for portability and quick deployment without compromising structural integrity. Built for enthusiasts and professionals, it provides the perfect balance between high-end performance and easy transportability.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "5.5 lbs (2500 g)"],
            ["Frame Construction", "Carbon Fibre & Aluminum"],
            ["Frame Configuration", "Foldable"],
            ["Screen Size", "7 inch"],
          ],
        },
      ],
      
      brochure: {
        headingId: "axl30l-spec-tab-brochure-heading",
        title: "Learn More About axl 30L?",
        brochureSrc: "/images/drone/spec1.png",
        brochureAlt: "axl 30L foldable kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30L Brochure",
            link: "/documents/axl30-l-brochure.pdf",
            variant: "orange-border file-download",
            download: "axl30-l-brochure.pdf",
          },
        
        ],
      },
    },

    {
      label: "8000mAh 3S",
      image: "/images/comp360/view1.png",
      description: "axl 30XL Drone Kit is an industrial-grade quadcopter airframe engineered for heavy-duty payloads and harsh operating environments. Featuring maximum structural strength and advanced propulsion compatibility, it is the ideal choice for developers and enterprise missions.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "6.2 lbs (2800 g)"],
            ["Frame Construction", "Carbon Fibre"],
            ["Frame Configuration", "Industrial"],
            ["Screen Size", "8 inch"],
          ],
        },
      ],
      
      brochure: {
        headingId: "axl30xl-spec-tab-brochure-heading",
        title: "Learn More About axl 30XL?",
        brochureSrc: "/images/product/book.png",
        brochureAlt: "axl 30XL industrial kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30XL Datasheet",
            link: "/documents/axl30-xl-datasheet.pdf",
            variant: "orange-border file-download",
            download: "axl30-xl-datasheet.pdf",
          },
        ],
      },
    },
    {
      label: "12000mAh 4S",
      image: "/images/comp360/view1.png",
      description: "axl 30XL Drone Kit is an industrial-grade quadcopter airframe engineered for heavy-duty payloads and harsh operating environments. Featuring maximum structural strength and advanced propulsion compatibility, it is the ideal choice for developers and enterprise missions.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "6.2 lbs (2800 g)"],
            ["Frame Construction", "Carbon Fibre"],
            ["Frame Configuration", "Industrial"],
            ["Screen Size", "8 inch"],
          ],
        },
      ],
      
      brochure: {
        headingId: "axl30xl-spec-tab-brochure-heading",
        title: "Learn More About axl 30XL?",
        brochureSrc: "/images/product/book.png",
        brochureAlt: "axl 30XL industrial kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30XL Datasheet",
            link: "/documents/axl30-xl-datasheet.pdf",
            variant: "orange-border file-download",
            download: "axl30-xl-datasheet.pdf",
          },
        ],
      },
    },
    {
      label: "12000mAh 6S",
      image: "/images/comp360/view1.png",
      description: "axl 30XL Drone Kit is an industrial-grade quadcopter airframe engineered for heavy-duty payloads and harsh operating environments. Featuring maximum structural strength and advanced propulsion compatibility, it is the ideal choice for developers and enterprise missions.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "6.2 lbs (2800 g)"],
            ["Frame Construction", "Carbon Fibre"],
            ["Frame Configuration", "Industrial"],
            ["Screen Size", "8 inch"],
          ],
        },
      ],
      
      brochure: {
        headingId: "axl30xl-spec-tab-brochure-heading",
        title: "Learn More About axl 30XL?",
        brochureSrc: "/images/product/book.png",
        brochureAlt: "axl 30XL industrial kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30XL Datasheet",
            link: "/documents/axl30-xl-datasheet.pdf",
            variant: "orange-border file-download",
            download: "axl30-xl-datasheet.pdf",
          },
        ],
      },
    },
    {
      label: "12000mAh 6S",
      image: "/images/comp360/view1.png",
      description: "axl 30XL Drone Kit is an industrial-grade quadcopter airframe engineered for heavy-duty payloads and harsh operating environments. Featuring maximum structural strength and advanced propulsion compatibility, it is the ideal choice for developers and enterprise missions.",
      groups: [
        {
          title: "General",
          rows: [
            ["Weight", "6.2 lbs (2800 g)"],
            ["Frame Construction", "Carbon Fibre"],
            ["Frame Configuration", "Industrial"],
            ["Screen Size", "8 inch"],
          ],
        },
      ],
      recommended: {
        headingBlock: {
          heading: "Recommended Components",
        },
        groups: [
          {
            rows: [
              ["Payload", "Industrial Sensor Pod"],
              ["Battery", "6S 16000mAh LiPo"],
              ["GPS", "RTK GNSS Module"],
              ["PDB", "axl Heavy-Duty PDB"],
              ["Remote Control", "axl Pro Radio Controller"],
            ],
          },
        ],
      },
      brochure: {
        headingId: "axl30xl-spec-tab-brochure-heading",
        title: "Learn More About axl 30XL?",
        brochureSrc: "/images/product/book.png",
        brochureAlt: "axl 30XL industrial kit brochure cover",
        actions: [
          {
            type: "border-btn",
            text: "Download axl 30XL Datasheet",
            link: "/documents/axl30-xl-datasheet.pdf",
            variant: "orange-border file-download",
            download: "axl30-xl-datasheet.pdf",
          },
        ],
      },
    },
  ];

  const componentIntroHeadingItems = [
    {
      subHead: "Built for High-End Power Performance",
      heading: "axl everfly 12000mAh 6S LiPo for UAV & RC Systems",
      desc:
        " Delivering high energy density, lightweight construction, and reliable power output, the axl everfly 12000mAh 6S LiPo is engineered for advanced drones, RC vehicles, robotics, and high-performance systems, ensuring longer runtime and consistent performance under demanding conditions.",
    },
  ];

  const componentIntroMedia = [
    {
      src: "/images/axl/control1.jpg",
      alt: "axl everfly 12000mAh 6S LiPo for UAV & RC Systems view 1",
      width: 517,
      height: 382,
    },
    {
      src: "/images/axl/control2.jpg",
      alt: "axl everfly 12000mAh 6S LiPo for UAV & RC Systems view 2",
      width: 517,
      height: 382,
    },
  ];

  const componentMiniBanner = {
    extraClass: "component-mini-banner",
    title: "axl Everfly",
    bannerLead: "IBuilt Light. Performs Heavy ",
    image: {
      src: "/images/axl/banner.png",
      // width: 919,
      // height: 737,
      alt: "axl Everfly 12000mAh 6S LiPo battery",
    },
    actions: [
      {
        type: "border-btn",
        text: "Buy Now",
        link: "#",
        variant: "orange-border arrow-btn-blk",
      },
    ],
    headingId: "oneview-hero-heading",
    titleTag: "h1",
  };

  return (
    <main className="component-page">
      <MiniSubBanner {...componentMiniBanner} />
      <ProductIntro
        headingItems={componentIntroHeadingItems}
        mediaItems={componentIntroMedia}
      />
      <IconFeatures items={featureCards} />
      <ProductShowcase extraClass="no-product-showcase"
        parallax
        watermarkText="EVERFLY"
        splitReveal={
          <>
            Powerful, lightweight, and built for performance, the axl everfly 12000mAh{" "}
            <span className="highlight">
            6S LiPo keeps advanced drones and RC systems running
            </span>{" "}
            longer and more reliably, even under demanding conditions.
          </>
        }
        view360={
         null
        }
      />
      <BoxUseCases extraClass="large-spacing"
        headingBlock={{
          heading: "Designed For",
          desc:
            "Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power",
        }}
        cases={boxUseCases}
      />
      <SpecificationsWithDownload
        specifications={{
          tabOption: true,
          headingBlock: {
            heading: "Specifications",
            desc: "Quadcopter · Carbon Fibre, ABS & Aluminum",
          },
          tabs: specificationTabs,
        }}
        brochure={{
          brochureSrc: "/images/product/book.png",
          brochureAlt: "axl drone documentation cover",
        }}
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
