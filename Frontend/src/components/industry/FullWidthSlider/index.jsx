"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Headingblock from "@/components/modules/SectionHeader";
import { renderHighlightText } from "@/lib/parseHighlightText";
import "./_fullwidthSlider.scss";

function SlideTitle({ title }) {
  if (!title) return null;

  return (
    <div className="slider-text">
      {renderHighlightText(title, {
        highlightTag: "strong",
        highlightClassName: "",
      })}
    </div>
  );
}

function SlideVideo({ src, poster, isActive, isVisible, onEnded, activeVideoRef }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (!isActive) {
      video.pause();
      video.currentTime = 0;
      return undefined;
    }

    if (activeVideoRef) {
      activeVideoRef.current = video;
    }

    if (!isVisible) {
      video.pause();
      return undefined;
    }

    let cancelled = false;

    const startPlayback = async () => {
      try {
        if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
          await new Promise((resolve, reject) => {
            const onReady = () => resolve();
            const onError = () => reject(new Error("Video failed to load"));
            video.addEventListener("canplay", onReady, { once: true });
            video.addEventListener("error", onError, { once: true });
            video.load();
          });
        }

        if (cancelled) return;
        await video.play();
      } catch {
        // Autoplay blocked or load failed — poster remains visible
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, [isActive, isVisible, src, activeVideoRef]);

  return (
    <video
      ref={videoRef}
      className="slideVideo"
      src={src}
      poster={poster}
      muted
      playsInline
      preload={isActive ? "auto" : "metadata"}
      onEnded={isActive ? onEnded : undefined}
    />
  );
}

export default function FullWidthSlider({
  data = {
    slides: [],
    headingBlock: null,
    showActions: false,
  },
}) {
  const slides = data.slides ?? [];
  const headingBlock = data.headingBlock ?? null;
  const showActions = data.showActions ?? headingBlock?.showActions ?? false;
  const hasHeadingBlock = Boolean(headingBlock?.items?.length);
  const swiperRef = useRef(null);
  const sliderRef = useRef(null);
  const activeVideoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleSlideChange = useCallback((swiper) => {
    activeVideoRef.current = null;
    swiper.slides.forEach((slideEl) => {
      if (!slideEl.classList.contains("swiper-slide-active")) {
        slideEl.querySelector("video")?.pause();
      }
    });
  }, []);

  const handleVideoEnded = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    if (slides.length <= 1) {
      const video = activeVideoRef.current;
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
      return;
    }

    swiper.slideNext();
  }, [slides.length]);

  const handleSwiperInit = useCallback((swiper) => {
    swiperRef.current = swiper;
  }, []);

  useEffect(() => {
    const root = sliderRef.current;
    if (!root) return undefined;

    const updateVisibility = () => {
      const rect = root.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      const visibleHeight =
        Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0);
      const ratio = rect.height > 0 ? visibleHeight / rect.height : 0;
      setIsVisible(ratio >= 0.15);
    };

    updateVisibility();

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && entry.intersectionRatio >= 0.15);
      },
      { threshold: [0, 0.15, 0.25, 0.5] }
    );

    observer.observe(root);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!slides.length) return null;

  return (
    <section
      className={[
        "fullWidthSlider",
        hasHeadingBlock && "fullWidthSlider--has-header",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {hasHeadingBlock ? (
        <div className="fullWidthSlider__header">
          <Headingblock
            align={headingBlock.align ?? "center"}
            className="fullWidthSlider__heading-block"
            showActions={showActions || Boolean(headingBlock.actions?.length)}
            items={headingBlock.items.map((item, index) =>
              index === 0 && headingBlock.actions?.length
                ? { ...item, actions: item.actions ?? headingBlock.actions }
                : item
            )}
          />
        </div>
      ) : null}

      <div className="fullWidthSlider__media" ref={sliderRef}>
        <Swiper
          modules={
            slides.length > 1
              ? [EffectFade, Navigation, Pagination]
              : [EffectFade]
          }
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop={slides.length > 1}
          speed={600}
          navigation={
            slides.length > 1
              ? {
                  nextEl: ".fullwidth-slider-next",
                  prevEl: ".fullwidth-slider-prev",
                }
              : false
          }
          pagination={
            slides.length > 1
              ? {
                  el: ".fullwidth-slider-pagination",
                  clickable: true,
                }
              : false
          }
          onSwiper={handleSwiperInit}
          onSlideChangeTransitionEnd={handleSlideChange}
          className="mainSlider"
        >
          {slides.map((item, index) => (
            <SwiperSlide key={item.id ?? `slide-${index}`}>
              {({ isActive }) => (
                <div className="slideItem">
                  <div className="mediaWrap">
                    <SlideVideo
                      src={item.video}
                      poster={item.poster}
                      isActive={isActive}
                      isVisible={isVisible}
                      onEnded={handleVideoEnded}
                      activeVideoRef={isActive ? activeVideoRef : null}
                    />
                  </div>

                  <div className="container">
                    <div className="contentBlock">
                      <SlideTitle title={item.title} />
                    </div>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {slides.length > 1 ? (
          <>
            <div className="swiper-pagination fullwidth-slider-pagination" />
            <div className="container fullWidthSlider__controls">
              <div className="swiper-controller">
              <button
                type="button"
                className="fullwidth-slider-prev swiper-button-prev"
                aria-label="Previous slide"
              />
              <button
                type="button"
                className="fullwidth-slider-next swiper-button-next"
                aria-label="Next slide"
              />
              </div>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
