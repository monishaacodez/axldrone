"use client";

import React, { useCallback, useMemo, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import { initSwiperLoop } from "@/lib/initSwiperLoop";

import "swiper/css";
import "./_logo-slider.scss";

const MAX_SLIDES_PER_VIEW = 6;

function getLoopSlides(items) {
  if (items.length === 0) return [];

  const minSlides = MAX_SLIDES_PER_VIEW * 3;
  let slides = [...items];

  while (slides.length < minSlides) {
    slides = [...slides, ...items];
  }

  return slides;
}

export default function LogoSlider({
  logos = [],
  className = "",
  space = 50,
}) {
  const list = Array.isArray(logos) ? logos : [];
  const slides = useMemo(() => getLoopSlides(list), [list]);
  const swiperRef = useRef(null);
  const refreshTimerRef = useRef(null);
  const canLoop = list.length > 1;
  const canSlide = list.length > 1;

  const refreshLoop = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;

    swiper.update();
    initSwiperLoop(swiper);
  }, []);

  const scheduleRefreshLoop = useCallback(() => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
    }

    refreshTimerRef.current = setTimeout(() => {
      refreshLoop();
    }, 100);
  }, [refreshLoop]);

  if (list.length === 0) {
    return null;
  }

  return (
    <div className={`logo-slider ${className}`}>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={2}
        slidesPerGroup={1}
        spaceBetween={space}
        breakpoints={{
          576: { slidesPerView: 3, spaceBetween: 24 },
          768: { slidesPerView: 4, spaceBetween: 32 },
          992: { slidesPerView: 5, spaceBetween: 40 },
          1200: { slidesPerView: MAX_SLIDES_PER_VIEW, spaceBetween: space },
        }}
        loop={canLoop}
        loopAdditionalSlides={MAX_SLIDES_PER_VIEW}
        loopPreventsSliding={false}
        watchOverflow={false}
        speed={1200}
        allowTouchMove={canSlide}
        simulateTouch={canSlide}
        grabCursor={false}
        touchRatio={1}
        touchStartPreventDefault={false}
        longSwipesRatio={0.2}
        resistanceRatio={0.85}
        observer
        observeParents
        resizeObserver
        watchSlidesProgress
        autoplay={
          canSlide
            ? {
                delay: 2500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                waitForTransition: true,
              }
            : false
        }
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          requestAnimationFrame(() => {
            refreshLoop();
            swiper.autoplay?.start();
          });
        }}
        onResize={refreshLoop}
        onSliderFirstMove={(swiper) => {
          swiper.autoplay?.stop();
        }}
        onTouchEnd={(swiper) => {
          swiper.autoplay?.start();
        }}
        onPointerUp={(swiper) => {
          swiper.autoplay?.start();
        }}
      >
        {slides.map((logo, i) => (
          <SwiperSlide key={`${logo?.src ?? "logo"}-${i}`}>
            <div className="logo-item">
              <Image
                src={logo?.src ?? ""}
                alt={
                  Math.floor(i / list.length) === 0
                    ? logo?.alt || "logo"
                    : ""
                }
                width={180}
                height={74}
                draggable={false}
                onLoad={scheduleRefreshLoop}
                style={{
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
