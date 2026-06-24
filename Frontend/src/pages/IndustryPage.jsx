"use client";

import ImageBanner from "@/components/component/ImageBanner";
import FullWidthSlider from "@/components/industry/FullWidthSlider";
import IndustryIntroSection from "@/components/industry/IndustryIntro";
import MediaContent from "@/components/industry/MediaContent";
import ThreeColumnGrid from "@/components/industry/ThreeColumnGrid";
import CTABanner from "@/components/modules/CTABanner";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import TabView from "@/components/industry/TabView";
import ProductFeatureSplit from "@/components/product/ProductFeatureSplit";

export default function IndustryPage() {
  const productFeatureSplitRows = [
    {
      id: "F400",
      heading:
        "F400",
      body: "Built for modern agriculture, the F400 drone delivers efficient crop spraying, field monitoring, precision coverage, and reliable large-scale farm operations.",
      image: {
        src: "/images/industry/case1.jpg",
        alt: "F400",
      },
      actions: [
        {
          type: "border-btn",
          text: "Explore F400",
          link: "/product",
          variant: "orange-border",
        },
      ],
    },
    {
      id: "Peregrine",
      heading:
        "Peregrine",
      body: "The Peregrine drone enables smart agricultural surveillance, crop health assessment, precision mapping, and efficient farm management across vast terrains",
      image: {
        src: "/images/industry/case2.jpg",
        alt: "Peregrine",
      },
      actions: [
        {
          type: "border-btn",
          text: "Explore Peregrine",
          link: "/product",
          variant: "orange-border",
        },
      ],
    },
   
  ];
  const tabViewItems = [
    {
      id: "crop-spraying",
      title: "Crop Spraying Automation",
      body: "Crop spraying automation using advanced drone systems ensures precise, uniform application of pesticides and fertilizers across large agricultural fields. It minimizes chemical wastage, reduces human exposure, and significantly lowers labor costs while improving efficiency, coverage speed, and overall crop health through consistent and data-driven spraying operations.",
      image: {
        src: "/images/industry/tab1.png",
        alt: "Drone spraying crops in a field",
      },
    },
    {
      id: "ndvi-monitoring",
      title: "NDVI Crop Health Monitoring",
      body: "Capture multispectral data to detect stress early, map vegetation health, and guide targeted interventions before yield is affected.",
      image: {
        src: "/images/industry/case2.jpg",
        alt: "Aerial crop health monitoring",
      },
    },
    {
      id: "irrigation-planning",
      title: "Irrigation Planning",
      body: "Use aerial insights to identify dry zones, optimise water distribution, and support data-driven irrigation schedules across varied terrain.",
      image: {
        src: "/images/industry/col1.png",
        alt: "Irrigation planning with drone data",
      },
    },
    {
      id: "pest-detection",
      title: "Pest & Disease Detection",
      body: "Spot infestation patterns from above, prioritise treatment areas, and respond faster with high-resolution imagery and analytics.",
      image: {
        src: "/images/industry/col2.png",
        alt: "Pest and disease detection in crops",
      },
    },
    {
      id: "yield-prediction",
      title: "Yield Prediction",
      body: "Combine growth-stage monitoring with historical field data to forecast harvest outcomes and improve planning across the season.",
      image: {
        src: "/images/industry/col3.png",
        alt: "Yield prediction using drone analytics",
      },
    },
  ];
  const industryLogos = [
    { src: "/images/home/logos8.svg", alt: "industry 1" },
    { src: "/images/home/logos9.svg", alt: "industry 2" },
    { src: "/images/home/logos10.svg", alt: "industry 3" },
    { src: "/images/home/logos11.svg", alt: "industry 4" },
    { src: "/images/home/logos12.svg", alt: "industry 5" },
    { src: "/images/home/logos13.svg", alt: "industry 6" },
  ];
  const threeColumnGridData = {
    headingBlock: {
      align: "center",
      items: [
        {
          heading: "Interesting Reads",
          desc: "Explore expert insights, industry trends, drone innovations, and technology updates through curated articles designed to inform and keep you ahead in drone technology.",
        },
      ],
    },
    cards: [
      {
        image: "/images/industry/col1.png",
        date: "June 31, 2026",
        title:
          "Precision Agriculture with Smart Drone Spraying Solutions",
        link: "#",
      },
  
      {
        image: "/images/industry/col2.png",
        date: "May 16, 2026",
        title:
          "Boosting Farm Efficiency Using Advanced Crop Monitoring Drones",
        link: "#",
      },
  
      {
        image: "/images/industry/col3.png",
        date: "June 12, 2026",
        title:
          "Drones are transforming wind farm maintenance by enabling faster inspections",
        link: "#",
      },
    ],
  };
  const sliderData = {
    headingBlock: {
      align: "center",
      items: [
        {
          heading: "Success Stories From the Field",
          desc: "From harsh terrains, axldrone technologies enable reliable global mission success",
        },
      ],
      actions: [
        {
          type: "link",
          text: "View All Case Studies",
          link: "#",
        },
      ],
    },
    slides: [
      {
        id: "tkm-logistics",
        video: "/images/industry/story1.mp4",
        poster: "/images/industry/fullwidth1.png",
        highlight: "TKM Logistics",
        title:
          "TKM Logistics made their complex journey efficient by integration of axldrones' advanced tracking services throughout the project",
      },
     
      {
        id: "agriculture-monitoring",
        video: "/images/home/video2.mp4",
        poster: "/images/industry/case2.jpg",
        title:
          "AI-powered drones transforming modern agriculture and field monitoring",
      },
      {
        id: "wind-farm-monitoring",
        video: "/images/home/story1.mp4",
        poster: "/images/industry/case2.jpg",
        highlight: "Wind Farm Monitoring",
        title:
          "Wind Farm Monitoring made their complex journey efficient by integration of axldrones' advanced tracking services throughout the project",
      },
    ],
  };
  const mediaContentData = {
    reverse: false,
    image: "/images/industry/media1.png",
    alt: "Agricultural drone in field",
    heading:
      "See Next-Generation Farming Drones in Action Across Agricultural Fields",
    highlightText: "Next-Generation Farming",
    description:
      "Experience our agricultural drones in real farming environments and discover how precision spraying, intelligent automation, and advanced aerial monitoring improve productivity, reduce operational effort, and support efficient crop management. Watch live performance demonstrations, explore key capabilities, and understand how our drone solutions adapt to modern agricultural needs.",
    actions: [
      {
        type: "border-btn",
        text: "Request a Live Demo",
        link: "#",
        variant: "orange-border",
      },
    ],
  };
  const industryIntroData = {
    heading: "Smart Drone Solutions for Modern Farming",
    description:
      "Optimize crop health, reduce operational costs, and increase yield using AI-powered aerial monitoring and spraying solutions.",
    buttonText: "Request a Quote",
    buttonLink: "#",
    benefits: [
      {
        icon: "/images/industry/icon-spray.svg",
        iconAlt: "Spraying time reduction",
        text: "40-60% reduction in spraying time",
      },
      {
        stat: { value: "30", suffix: "%" },
        text: "upto 30% cost savings",
      },
      {
        icon: "/images/industry/icon-yield.svg",
        iconAlt: "Improved crop yield",
        text: "Improved crop yield",
      },
      {
        icon: "/images/industry/icon-chemical.svg",
        iconAlt: "Reduced chemical wastage",
        text: "Reduced chemical wastage",
      },
    ],
  };
  return (
    <main className="industry-page">
      <IndustryIntroSection data={industryIntroData} />
      <ImageBanner
        noContainer
        parallax
        data={{
          image: "/images/industry/image-banner.png",
          alt: "Agriculture Banner",
        }}
      />
      <TabView label="KEY USE CASES" tabs={tabViewItems} />
      <ProductFeatureSplit
        showHeadingBlock
        headingBlock={{
          align: "center",
          items: [
            {
              heading: "Drones Specialised for Agriculture",
              desc: "Discover advanced drone systems built for real-world challenges, combining intelligent automation, rugged design, and precise data capture to power smarter farming operations.",
            },
          ],
        }}
        rows={productFeatureSplitRows}
      />
      <FullWidthSlider data={sliderData} />
       <MediaContent data={mediaContentData} />
       <ThreeColumnGrid data={threeColumnGridData} />
      <CTABanner />

      <LogoSliderHeading
        showHeading={false}
        logos={industryLogos}
        className="industry-slider"
      />
    </main>
  );
}
