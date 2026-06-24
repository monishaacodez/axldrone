"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import { getSliderItems } from "../listingUtils";
import ListingCard from "../ListingCard";
import { initSwiperLoop } from "@/lib/initSwiperLoop";

import "swiper/css";
import "swiper/css/navigation";
import "./_listing-slider.scss";

const MAX_SLIDES_PER_VIEW = 3;

function getSliderProgress(swiper, totalItems) {
  if (totalItems <= 0) return 0;
  if (totalItems === 1) return 1;

  const index = swiper.realIndex % totalItems;
  const maxIndex = Math.max(1, totalItems - 1);
  return Math.min(1, Math.max(0, index / maxIndex));
}

/** Duplicate items so Swiper loop works with fractional slidesPerView. */
function getLoopSlides(items) {
  if (items.length <= 1) return items;

  const minSlides = MAX_SLIDES_PER_VIEW * 3;
  let slides = items.map((item, index) => ({
    ...item,
    loopKey: `${item.slug}-${index}`,
  }));

  let copy = 1;
  while (slides.length < minSlides) {
    slides = [
      ...slides,
      ...items.map((item, index) => ({
        ...item,
        loopKey: `${item.slug}-copy${copy}-${index}`,
      })),
    ];
    copy += 1;
  }

  return slides;
}

export default function ListingSlider({
  data,
  detailBasePath = "/blog",
  sliderNavId: navId = "listing",
  ariaLabel = "Latest posts",
  sliderDefaults,
}) {
  const sliderItems = getSliderItems(data, sliderDefaults);

  const swiperSlides = useMemo(
    () => (sliderItems.length > 1 ? getLoopSlides(sliderItems) : sliderItems),
    [sliderItems]
  );

  const slideCount = sliderItems.length;
  const enableLoop = slideCount > 1;
  const showNavOnMobile = slideCount > 1;
  const showNavOnDesktop = slideCount > 1;

  const [isMobile, setIsMobile] = useState(false);
  const shouldAutoplay = isMobile && slideCount > 1;

  const sectionTitle =
    data?.slider?.sectionTitle ??
    sliderDefaults?.slider?.sectionTitle ??
    "Latest Posts";

  const autoplayDelay =
    data?.slider?.autoplayDelay ??
    sliderDefaults?.slider?.autoplayDelay ??
    3500;

  const prevSelector = `.listing-slider-prev-${navId}`;
  const nextSelector = `.listing-slider-next-${navId}`;

  const reactId = useId().replace(/:/g, "");

  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  const [progress, setProgress] = useState(0);

  const updateSwiperState = useCallback(
    (swiper) => {
      setProgress(getSliderProgress(swiper, slideCount));
    },
    [slideCount]
  );

  const refreshListingSwiper = useCallback(
    (swiper) => {
      if (!swiper) return;

      if (enableLoop) {
        initSwiperLoop(swiper);
        swiper.navigation?.update();
      } else {
        swiper.update();
      }

      if (shouldAutoplay && swiper.params.autoplay) {
        swiper.autoplay?.start();
      } else {
        swiper.autoplay?.stop();
      }
    },
    [enableLoop, shouldAutoplay]
  );

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || !enableLoop) return undefined;

    requestAnimationFrame(() => {
      if (swiper.navigation && !swiper.navigation.initialized) {
        swiper.navigation.init();
      }

      refreshListingSwiper(swiper);
      updateSwiperState(swiper);
    });

    return undefined;
  }, [enableLoop, navId, refreshListingSwiper, slideCount, updateSwiperState]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 990px)");
    const updateViewport = () => setIsMobile(mq.matches);

    updateViewport();
    mq.addEventListener("change", updateViewport);

    return () => mq.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return undefined;

    if (shouldAutoplay) {
      swiper.autoplay?.start();
    } else {
      swiper.autoplay?.stop();
    }

    return undefined;
  }, [shouldAutoplay]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const swiper = swiperRef.current;
          if (!swiper) return;

          if (entry.isIntersecting) {
            if (shouldAutoplay) {
              initSwiperLoop(swiper);
              swiper.autoplay?.start();
            }
          } else {
            swiper.autoplay?.stop();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [shouldAutoplay]);

  if (!slideCount) return null;

  const swiperModules = enableLoop ? [Navigation, Autoplay] : [Autoplay];

  return (
    <section
      ref={sectionRef}
      className={[
        "listing-slider",
        showNavOnMobile && "listing-slider--nav-mobile",
        showNavOnDesktop && "listing-slider--nav-desktop",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={ariaLabel}
      data-listing-slider={reactId}
    >
      <div className="container">
        <div className="listing-slider__heading">
          <div className="listing-slider__title">{sectionTitle}</div>

          <div className="listing-slider__progress" aria-hidden="true">
            <span
              className="listing-slider__progress-fill"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <div className="listing-slider__wrapper">
          <Swiper
            className="listing-slider__swiper"
            modules={swiperModules}
            breakpointsBase="container"
            observer
            observeParents
            resizeObserver
            updateOnWindowResize
            watchSlidesProgress
            watchOverflow={false}
            slidesPerView={1}
            slidesPerGroup={1}
            spaceBetween={16}
            speed={800}
            preventClicks={false}
            preventClicksPropagation={false}
            touchStartPreventDefault={false}
            centeredSlides={false}
            loop={enableLoop}
            loopAddBlankSlides={enableLoop}
            loopAdditionalSlides={enableLoop ? MAX_SLIDES_PER_VIEW : 0}
            loopPreventsSliding={false}
            navigation={
              enableLoop
                ? {
                    prevEl: prevSelector,
                    nextEl: nextSelector,
                  }
                : false
            }
            autoplay={
              slideCount > 1
                ? {
                    delay: autoplayDelay,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                    stopOnLastSlide: false,
                    waitForTransition: true,
                  }
                : false
            }
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateSwiperState(swiper);
            }}
            onSlideChange={(swiper) => {
              updateSwiperState(swiper);
            }}
            onSlideChangeTransitionEnd={(swiper) => {
              updateSwiperState(swiper);
            }}
            onBreakpoint={(swiper) => {
              refreshListingSwiper(swiper);
              updateSwiperState(swiper);
            }}
            onResize={(swiper) => {
              refreshListingSwiper(swiper);
              updateSwiperState(swiper);
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16, slidesPerGroup: 1 },
              768: { slidesPerView: 1.12, spaceBetween: 20, slidesPerGroup: 1 },
              992: { slidesPerView: 1.6, spaceBetween: 24, slidesPerGroup: 1 },
              1200: { slidesPerView: 1.9, spaceBetween: 20, slidesPerGroup: 1 },
              1240: { slidesPerView: 1.9, spaceBetween: 20, slidesPerGroup: 1 },
              1600: { slidesPerView: 2.1, spaceBetween: 20, slidesPerGroup: 1 },
            }}
          >
            {swiperSlides.map((item, index) => (
              <SwiperSlide
                key={`${navId}-${item.loopKey ?? item.slug}-${index}`}
                className="listing-slider__slide"
              >
                <ListingCard
                  slug={item.slug}
                  title={item.title}
                  excerpt={item.excerpt}
                  image={item.image}
                  detailBasePath={detailBasePath}
                  href={item.link}
                  openInNewTab={item.openInNewTab}
                  action={item.action}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {enableLoop ? (
            <div className="listing-slider__nav swiper-controller">
              <div
                className={`listing-slider-prev-${navId} swiper-button-prev`}
                aria-label="Previous slide"
              />
              <div
                className={`listing-slider-next-${navId} swiper-button-next`}
                aria-label="Next slide"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
