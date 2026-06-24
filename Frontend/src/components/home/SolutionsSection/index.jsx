"use client";

import { useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import SolutionCard from "./SolutionCard";
import "./_solutions.scss";
import HeadingBlock from "@/components/modules/SectionHeader";
import { initSwiperLoop } from "@/lib/initSwiperLoop";

export default function Solutions({ cms }) {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  const heading = typeof cms?.heading === "string" ? cms.heading.trim() : "";
  const desc =
    typeof cms?.descriptionPlain === "string" ? cms.descriptionPlain.trim() : "";
  const items = (cms?.items || []).filter((it) => it?.image);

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

  if (!items.length) {
    return null;
  }

  const headingItems =
    heading || desc ? [{ heading, desc }] : [];

  return (
    <section ref={sectionRef} className="solutions">
      {headingItems.length > 0 ? (
        <HeadingBlock align="left" animate items={headingItems} />
      ) : null}
      <div className="container">
        <div className="solutions-wrapper">
          <div className="swiper-controller container">
            <div className="solution-prev swiper-button-prev" />
            <div className="solution-next swiper-button-next" />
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
            slidesPerView={1.1}
            slidesPerGroup={1}
            centeredSlides={false}
            loop
            loopAddBlankSlides
            loopAdditionalSlides={1}
            watchOverflow={false}
            speed={800}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
              stopOnLastSlide: false,
            }}
            navigation={{
              nextEl: ".solution-next",
              prevEl: ".solution-prev",
            }}
            breakpoints={{
              0: { slidesPerView: 1.1, spaceBetween: 20, slidesPerGroup: 1 },
              768: { slidesPerView: 2, spaceBetween: 20, slidesPerGroup: 1 },
              1300: { slidesPerView: 1.5, spaceBetween: 20, slidesPerGroup: 1 },
            }}
          >
            {items.map((it, index) => (
              <SwiperSlide key={`${it.title || "solution"}-${index}`}>
                <SolutionCard
                  title={it.title}
                  desc={it.desc}
                  image={it.image}
                  imageAlt={it.imageAlt}
                  href={it.href}
                  openInNewTab={it.openInNewTab}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
