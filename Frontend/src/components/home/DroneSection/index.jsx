"use client";

import { useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import CompCard from "./CompCard";
import "./_drone_comp.scss";
import HeadingBlock from "@/components/modules/SectionHeader";
import { initSwiperLoop } from "@/lib/initSwiperLoop";

export default function DroneComponent({ cms }) {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  const heading = typeof cms?.heading === "string" ? cms.heading.trim() : "";
  const desc =
    typeof cms?.descriptionPlain === "string" ? cms.descriptionPlain.trim() : "";
  const ctaText = typeof cms?.ctaText === "string" ? cms.ctaText.trim() : "";
  const ctaLink = typeof cms?.ctaLink === "string" ? cms.ctaLink.trim() : "";
  const type = cms?.ctaType || "link";
  const openInNewTab = Boolean(cms?.openInNewTab);
  const items = (cms?.items || []).filter((it) => it?.image);
  const sectionActions = ctaText
    ? [
        {
          type: type || "link",
          text: ctaText,
          link: ctaLink || "#",
          openInNewTab,
        },
      ]
    : [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const swiper = swiperRef.current;
          if (!swiper?.autoplay) return;

          if (entry.isIntersecting) {
            initSwiperLoop(swiper);
            swiper.autoplay.start();
          } else {
            swiper.autoplay.stop();
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  if (!items.length) return null;

  const headingItems =
    heading || desc || sectionActions.length
      ? [
          {
            heading,
            desc,
            actions: sectionActions,
          },
        ]
      : [];

  return (
    <section ref={sectionRef} className="DroneComponents">
      {headingItems.length > 0 ? (
        <HeadingBlock
          align="left"
          showActions={sectionActions.length > 0}
          items={headingItems}
        />
      ) : null}
      <div className="container">
        <div className="DroneComp-wrapper">
          <div className="swiper-controller container">
            <div className="DroneComp-prev swiper-button-prev" />
            <div className="DroneComp-next swiper-button-next" />
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              requestAnimationFrame(() => {
                initSwiperLoop(swiper);
                swiper.autoplay?.stop();
              });
            }}
            onBreakpoint={(swiper) => initSwiperLoop(swiper)}
            spaceBetween={20}
            slidesPerView={1.2}
            slidesPerGroup={1}
            centeredSlides={false}
            loop
            loopAddBlankSlides
            loopAdditionalSlides={1}
            watchOverflow={false}
            speed={600}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
              stopOnLastSlide: false,
            }}
            navigation={{
              nextEl: ".DroneComp-next",
              prevEl: ".DroneComp-prev",
            }}
            breakpoints={{
              0: { slidesPerView: 1.2, spaceBetween: 20, slidesPerGroup: 1 },
              768: { slidesPerView: 2.5, spaceBetween: 20, slidesPerGroup: 1 },
              1300: { slidesPerView: 2.7, spaceBetween: 20, slidesPerGroup: 1 },
            }}
          >
            {items.map((it, i) => (
              <SwiperSlide key={`${it.title}-${i}`}>
                <CompCard
                  title={it.title}
                  image={it.image}
                  imageAlt={it.imageAlt}
                  button={it.button}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
