"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import { useRef, useState, useEffect, useMemo } from "react";
import Image from "next/image";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./_hero-video.scss";

import ActionButtons from "@/components/UI/ActionButton";
import { initParallax } from "@/js/parallax";

export default function HeroSlider({ slides: slidesProp }) {
  const slides = useMemo(
    () =>
      (Array.isArray(slidesProp) ? slidesProp : []).filter(
        (s) => typeof s?.src === "string" && s.src.trim(),
      ),
    [slidesProp],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const videoRefs = useRef([]);
  const heroSectionRef = useRef(null);

  useEffect(() => {
    const slide = slides[activeIndex];
    if (slide?.type !== "video") return;
    const video = videoRefs.current[activeIndex];
    if (!video) return;
    video.muted = true;
    const p = video.play();
    if (p) p.catch(() => {});
  }, [activeIndex, slides]);

  useEffect(() => {
    const firstSlide = slides[0];
    if (firstSlide?.type !== "video") return;
    const first = videoRefs.current[0];
    if (!first) return;
    const p = first.play();
    if (p) p.catch(() => {});
  }, [slides]);

  const handleSlideChange = (swiper) => {
    const index = swiper.realIndex;
    setActiveIndex(index);

    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (slides[i]?.type !== "video") return;

      if (i !== index) {
        video.pause();
        video.currentTime = 0;
      } else {
        video.muted = true;
        const p = video.play();
        if (p) p.catch(() => {});
      }
    });
  };

  const goNext = () => {
    swiperRef.current?.slideNext();
  };

  useEffect(() => {
    const cleanup = initParallax();
    return () => cleanup();
  }, []);

  if (slides.length === 0) {
    return null;
  }

  return (
    <section
      ref={heroSectionRef}
      className="hero-slider parallax"
      data-parallax="0.3"
    >
      <Swiper
        modules={[EffectFade, Navigation, Pagination]}
        effect="fade"
        loop={slides.length > 1}
        speed={1000}
        navigation={{
          nextEl: ".hero-video-next",
          prevEl: ".hero-video-prev",
        }}
        pagination={{
          clickable: true,
        }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={handleSlideChange}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="hero-video-block">
              <div className="hero-video">
                {slide.type === "image" ? (
                  <Image
                    src={slide.src}
                    alt={
                      (typeof slide.bannerImageAlt === "string" &&
                        slide.bannerImageAlt.trim()) ||
                      ""
                    }
                    className="hero-image"
                    fill
                    priority={index === 0}
                    sizes="100vw"
                  />
                ) : (
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    muted
                    playsInline
                    preload="auto"
                    poster={slide.poster?.trim() || undefined}
                    onEnded={goNext}
                  >
                    <source src={slide.src} type="video/mp4" />
                  </video>
                )}
              </div>

              <div className="container">
                <div className="hero-content">
                  {slide.title ? <div className="hero-title">{slide.title}</div> : null}
                  {slide.desc ? <div className="hero-desc">{slide.desc}</div> : null}

                  <div className="hero-cta">
                    {slide.btn1?.text?.trim() ? (
                      <ActionButtons
                        actions={[
                          {
                            type: slide.btn1?.type?.trim() || "border-btn",
                            text: slide.btn1.text,
                            link: slide.btn1?.link || "",
                            variant: "white-border",
                            openInNewTab: Boolean(slide.btn1?.openInNewTab),
                          },
                        ]}
                      />
                    ) : null}

                    {slide.btn2?.text?.trim() ? (
                      <ActionButtons
                        actions={[
                          {
                            type: slide.btn2?.type?.trim() || "filled-btn",
                            text: slide.btn2.text,
                            link: slide.btn2?.link || "",
                            variant: "white-filled-arrow",
                            openInNewTab: Boolean(slide.btn2?.openInNewTab),
                          },
                        ]}
                      />
                    ) : null}
                  </div>
                </div>
                <div className="swiper-controller container">
                  <div className="hero-video-prev swiper-button-prev"></div>
                  <div className="hero-video-next swiper-button-next"></div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
