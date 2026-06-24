"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import HeadingBlock from "../../modules/SectionHeader";
import HighlightLine from "../HighlightLine";
import "./_story-slider.scss";

/** Matches `.story-tabs` horizontal overflow in _story-slider.scss ($lg - 1px) */
const STORY_TABS_OVERFLOW_MAX_WIDTH = 991;

function isStoryTabsOverflowLayout() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(max-width: ${STORY_TABS_OVERFLOW_MAX_WIDTH}px)`).matches;
}

function getCenteredStoryTabIndex(tabsContainer) {
  const tabs = tabsContainer?.querySelectorAll(".story-tab");
  if (!tabs?.length) return 0;

  const containerRect = tabsContainer.getBoundingClientRect();
  const containerCenter = containerRect.left + containerRect.width / 2;
  let bestIndex = 0;
  let bestDistance = Infinity;

  tabs.forEach((tab) => {
    const tabRect = tab.getBoundingClientRect();
    const tabCenter = tabRect.left + tabRect.width / 2;
    const distance = Math.abs(tabCenter - containerCenter);
    const index = Number(tab.dataset.storyIndex);
    if (!Number.isNaN(index) && distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });

  return bestIndex;
}

function scrollActiveStoryTab(tabsContainer, isProgrammaticRef) {
  if (!isStoryTabsOverflowLayout()) return;

  const activeTab = tabsContainer?.querySelector(".story-tab.active");
  if (!tabsContainer || !activeTab) return;
  if (tabsContainer.scrollWidth <= tabsContainer.clientWidth) return;

  const containerRect = tabsContainer.getBoundingClientRect();
  const tabRect = activeTab.getBoundingClientRect();
  const targetScrollLeft =
    tabsContainer.scrollLeft +
    (tabRect.left - containerRect.left) -
    (containerRect.width - tabRect.width) / 2;
  const maxScroll = tabsContainer.scrollWidth - tabsContainer.clientWidth;

  if (isProgrammaticRef) isProgrammaticRef.current = true;
  tabsContainer.scrollTo({
    left: Math.max(0, Math.min(targetScrollLeft, maxScroll)),
    behavior: "smooth",
  });

  if (!isProgrammaticRef) return;
  const release = () => {
    isProgrammaticRef.current = false;
  };
  tabsContainer.addEventListener("scrollend", release, { once: true });
  setTimeout(release, 500);
}

/** Slides are always video; type and duration are not read from CMS. */

function UniversalVideo({ slide, isActive, isVisible, onProgress, onEnded, index }) {
  const videoRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const [isYtReady, setIsYtReady] = useState(false);
  const pollInterval = useRef(null);

  const isYouTube =
    slide.video &&
    (slide.video.includes("youtube.com") || slide.video.includes("youtu.be"));
  const ytId = isYouTube ? (slide.video.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/)?.[1]) : null;
  const playerId = `yt-player-${index}-${ytId}`;

  useEffect(() => {
    if (!isYouTube && videoRef.current) {
      if (isActive && isVisible) {
        videoRef.current.play().catch(() => { });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive, isVisible, isYouTube]);

  useEffect(() => {
    if (isYouTube && ytId) {
      // Load YT API if not present
      if (!window.YT) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }

      const initPlayer = () => {
        if (ytPlayerRef.current) return;
        ytPlayerRef.current = new window.YT.Player(playerId, {
          videoId: ytId,
          playerVars: {
            autoplay: 1,
            controls: 0,
            mute: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            loop: 1,
            playlist: ytId, // Required for looping
            iv_load_policy: 3, // Hide annotations
            fs: 0, // Disable full screen button
            disablekb: 1, // Disable keyboard controls
            autohide: 1,
          },
          events: {
            onReady: () => {
              setIsYtReady(true);
              if (isActive && isVisible) ytPlayerRef.current.playVideo();
            },
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.ENDED) {
                onEnded();
              }
            },
          },
        });
      };

      const checkYT = () => {
        if (window.YT && window.YT.Player && typeof window.YT.Player === 'function') {
          initPlayer();
        } else {
          setTimeout(checkYT, 200);
        }
      };

      checkYT();
    }

    return () => {
      if (ytPlayerRef.current?.destroy) {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
      if (pollInterval.current) clearInterval(pollInterval.current);
    };
  }, [ytId, isYouTube, playerId]);

  useEffect(() => {
    if (isYouTube && isYtReady && ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
      if (isActive && isVisible) {
        if (typeof ytPlayerRef.current.seekTo === 'function') ytPlayerRef.current.seekTo(0);
        ytPlayerRef.current.playVideo();
        pollInterval.current = setInterval(() => {
          if (typeof ytPlayerRef.current.getCurrentTime === 'function' && typeof ytPlayerRef.current.getDuration === 'function') {
            const currentTime = ytPlayerRef.current.getCurrentTime();
            const duration = ytPlayerRef.current.getDuration();
            if (duration > 0) {
              onProgress((currentTime / duration) * 100);
            }
          }
        }, 500);
      } else {
        if (typeof ytPlayerRef.current.pauseVideo === 'function') ytPlayerRef.current.pauseVideo();
        if (pollInterval.current) clearInterval(pollInterval.current);
      }
    }
    return () => {
      if (pollInterval.current) clearInterval(pollInterval.current);
    };
  }, [isActive, isVisible, isYtReady, isYouTube]);

  if (isYouTube) {
    return (
      <div className="yt-wrapper">
        <div id={playerId}></div>
        <div className="yt-overlay"></div>
      </div>
    );
  }

  return (
    <div className="video-wrapper-inner">
      <div className="yt-overlay"></div>
      <video
        ref={videoRef}
        src={slide.video}
        muted
        playsInline
        onTimeUpdate={(e) => onProgress((e.target.currentTime / e.target.duration) * 100)}
        onEnded={onEnded}
      />
    </div>
  );
}

export default function StorySlider({
  slides = [],
  headingData,
  manySlides = false,
  multiSlidesPerView = { 0: 4, 768: 4, 1200: 4 },
  multiSpaceBetween = { 0: 16, 768: 20, 1200: 24 },
  multiSlidesPerGroup = { 0: 4, 768: 4, 1200: 4 },
  tabsPerPage = 4,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const swiperRef = useRef(null);
  const timerRef = useRef(null);
  const sectionRef = useRef(null);
  const tabsContainerRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const skipInitialTabScrollRef = useRef(true);
  const isProgrammaticTabScrollRef = useRef(false);
  const [isMobileTabsLayout, setIsMobileTabsLayout] = useState(false);
  const currentGroupSize = tabsPerPage;
  const groupStartIndex = Math.floor(activeIndex / currentGroupSize) * currentGroupSize;
  const tabSlides = slides.slice(groupStartIndex, groupStartIndex + currentGroupSize);
  const tabsToRender = isMobileTabsLayout ? slides : tabSlides;

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${STORY_TABS_OVERFLOW_MAX_WIDTH}px)`);
    const update = () => setIsMobileTabsLayout(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSlideChange = (swiper) => {
    const nextIndex = swiper.realIndex;
    setActiveIndex(nextIndex);
    setProgress(0);
    if (timerRef.current) clearInterval(timerRef.current);

    const newSlide = slides[nextIndex];
    if (newSlide?.type === "image" && isVisible) {
      startImageTimer(newSlide.duration || 5000);
    }
  };

  const startImageTimer = (duration) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(timerRef.current);
        swiperRef.current?.slideNext();
      }
    }, 50);
  };

  useEffect(() => {
    if (!slides?.length) return;
    if (skipInitialTabScrollRef.current) {
      skipInitialTabScrollRef.current = false;
      return;
    }

    const frameId = requestAnimationFrame(() => {
      scrollActiveStoryTab(tabsContainerRef.current, isProgrammaticTabScrollRef);
    });
    return () => cancelAnimationFrame(frameId);
  }, [activeIndex, slides]);

  // Mobile: scrolling overflow tabs updates the active video/slide
  useEffect(() => {
    const container = tabsContainerRef.current;
    if (!container || !isMobileTabsLayout) return;

    let scrollEndTimer;

    const syncSlideFromTabScroll = () => {
      if (isProgrammaticTabScrollRef.current) return;
      const centeredIndex = getCenteredStoryTabIndex(container);
      if (centeredIndex !== activeIndex) {
        swiperRef.current?.slideToLoop(centeredIndex);
      }
    };

    const onScroll = () => {
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(syncSlideFromTabScroll, 120);
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    container.addEventListener("scrollend", syncSlideFromTabScroll, { passive: true });

    return () => {
      container.removeEventListener("scroll", onScroll);
      container.removeEventListener("scrollend", syncSlideFromTabScroll);
      clearTimeout(scrollEndTimer);
    };
  }, [activeIndex, isMobileTabsLayout]);

  const storyHeading = Array.isArray(headingData) ? headingData : [];
  const showHeadingActions = storyHeading.some(
    (item) => Array.isArray(item?.actions) && item.actions.length > 0,
  );

  if (!slides?.length) {
    return null;
  }

  return (
    <section className="story-slider-section" ref={sectionRef}>
      {storyHeading.length > 0 ? (
        <HeadingBlock
          items={storyHeading}
          align="center"
          headingTag="h2"
          showActions={showHeadingActions}
        />
      ) : null}
      <div className="container">
        <div className="story-tabs" ref={tabsContainerRef}>
          {tabsToRender.map((slide, localIndex) => {
            const index = isMobileTabsLayout ? localIndex : groupStartIndex + localIndex;
            return (
            <div
              key={index}
              data-story-index={index}
              className={`story-tab ${index === activeIndex ? "active" : ""} ${index < activeIndex ? "completed" : ""}`}
              onClick={() => swiperRef.current?.slideToLoop(index)}
            >
              <div className="progress-container">
                <div className="progress-bar" style={{ width: index === activeIndex ? `${progress}%` : "0%" }} />
              </div>
              <div className="tab-content">
                <p className="tab-desc">
                  <HighlightLine text={slide.tabLabel} />
                </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
      <div className="slider-wrapper">
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={handleSlideChange}
          modules={manySlides ? [Navigation] : [EffectFade]}
          effect={manySlides ? "slide" : "fade"}
          loop={slides.length > 1}
          loopAddBlankSlides={manySlides}
          speed={800}
          slidesPerView={manySlides ? multiSlidesPerView[0] || 1.1 : 1}
          spaceBetween={manySlides ? multiSpaceBetween[0] || 12 : 0}
          slidesPerGroup={manySlides ? multiSlidesPerGroup[0] || 4 : 1}
          breakpoints={
            manySlides
              ? {
                  0: {
                    slidesPerView: multiSlidesPerView[0] || 4,
                    spaceBetween: multiSpaceBetween[0] || 12,
                    slidesPerGroup: multiSlidesPerGroup[0] || 4,
                  },
                  768: {
                    slidesPerView: multiSlidesPerView[768] || 4,
                    spaceBetween: multiSpaceBetween[768] || 16,
                    slidesPerGroup: multiSlidesPerGroup[768] || 4,
                  },
                  1200: {
                    slidesPerView: multiSlidesPerView[1200] || 4,
                    spaceBetween: multiSpaceBetween[1200] || 24,
                    slidesPerGroup: multiSlidesPerGroup[1200] || 4,
                  },
                }
              : undefined
          }
          className="main-swiper"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <div className="media-container">
                  <UniversalVideo
                    slide={slide}
                    isActive={isActive}
                    isVisible={isVisible}
                    onProgress={(p) => isActive && setProgress(p)}
                    onEnded={() => isActive && swiperRef.current?.slideNext()}
                    index={index}
                  />
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-container container">
          <div className="swiper-controller">
            <button
              type="button"
              ref={prevBtnRef}
              className="story-video-prev swiper-button-prev"
              aria-label="Previous story"
              onClick={() => swiperRef.current?.slidePrev()}
            />
            <button
              type="button"
              ref={nextBtnRef}
              className="story-video-next swiper-button-next"
              aria-label="Next story"
              onClick={() => swiperRef.current?.slideNext()}
            />
          </div>
        </div>
      </div>
    </section>
  );
}