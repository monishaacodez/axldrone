"use client";

import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import HeadingBlock from "@/components/modules/SectionHeader";
import NewsCard from "./NewsCard";

import "swiper/css";
import "swiper/css/navigation";
import "./_news.scss";

export default function NewsSection({ cms }) {
  const swiperRef = useRef(null);
  const sectionRef = useRef(null);

  const heading = typeof cms?.heading === "string" ? cms.heading.trim() : "";
  const desc =
    typeof cms?.descriptionPlain === "string" ? cms.descriptionPlain.trim() : "";
  const ctaText = typeof cms?.ctaText === "string" ? cms.ctaText.trim() : "";
  const ctaLink = typeof cms?.ctaLink === "string" ? cms.ctaLink.trim() : "";
  const newsItems = (cms?.items || []).filter((it) => it?.image);

  const sectionActions = ctaText
    ? [
        {
          type: "link",
          text: ctaText,
          link: ctaLink || "#",
          className: "action-link",
          openInNewTab: Boolean(cms?.ctaOpenInNewTab),
        },
      ]
    : [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !swiperRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            swiperRef.current.autoplay?.start();
          } else {
            swiperRef.current.autoplay?.stop();
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  if (!newsItems.length) {
    return null;
  }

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
    <section className="news-section" ref={sectionRef}>
      {headingItems.length > 0 ? (
        <HeadingBlock
          align="center"
          showActions={sectionActions.length > 0}
          items={headingItems}
        />
      ) : null}

      <div className="container">
        <div className="news-slider-wrapper">
          <Swiper
            modules={[Navigation, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              swiper.autoplay?.start();
            }}
            spaceBetween={18}
            slidesPerView={1.15}
            centeredSlides={false}
            loop={newsItems.length > 1}
            speed={800}
            navigation={{
              nextEl: ".news-next",
              prevEl: ".news-prev",
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
              waitForTransition: true,
            }}
            breakpoints={{
              0: { slidesPerView: 1.1, spaceBetween: 12 },
              680: { slidesPerView: 1.15, spaceBetween: 16 },
              991: { slidesPerView: 1.06, spaceBetween: 20 },
              1300: {
                slidesPerView: 1.3,
                spaceBetween: 50,
              },
              1600: {
                slidesPerView: 1.5,
                spaceBetween: 110,
              },
            }}
          >
            {newsItems.map((item, index) => (
              <SwiperSlide key={`${item.title || "news"}-${index}`}>
                <NewsCard {...item} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="swiper-controller container">
            <div className="news-prev swiper-button-prev" />
            <div className="news-next swiper-button-next" />
          </div>
        </div>
      </div>
    </section>
  );
}
