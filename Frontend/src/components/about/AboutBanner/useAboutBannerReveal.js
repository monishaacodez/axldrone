import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const YEAR_CUT_RATIO = 0.1;

function measureRevealMetrics(stageEl, highlightEl, yearEl) {
  const yearHeight = yearEl.offsetHeight;
  const highlightHeight = highlightEl.offsetHeight;

  const cutRatio = YEAR_CUT_RATIO;

  const cutPx = yearHeight * cutRatio;
  const visiblePx = yearHeight - cutPx;

  stageEl.style.setProperty(
    "--year-visible",
    `${visiblePx}px`
  );

  stageEl.style.setProperty(
    "--year-cut",
    `${cutPx}px`
  );

  return {
    boxLoadY: 0,

    // subtle scroll float
    boxScrollY: highlightHeight * 0.04,
  };
}

export default function useAboutBannerReveal({
  sectionRef,
  revealRef,
  yearRef,
  highlightRef,
}) {
  useEffect(() => {
    const section = sectionRef.current;

    const reveal = revealRef.current;

    const yearEl = yearRef.current;

    const highlightEl = highlightRef.current;

    const stageEl =
      reveal?.querySelector(".about-banner__stage");

    if (
      !section ||
      !reveal ||
      !yearEl ||
      !highlightEl ||
      !stageEl
    ) {
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    let revealTl = null;

    let scrollTl = null;

    let trigger = null;

    // ====================================
    // RESET STATE
    // ====================================

    const resetState = () => {
      const title = highlightEl.querySelector(
        ".about-banner__highlight-title"
      );

      const body = highlightEl.querySelector(
        ".about-banner__highlight-body"
      );

      gsap.set(yearEl, {
        clipPath: "inset(100% 0% 0% 0%)",
        y: 24,
        opacity: 1,
      });

      gsap.set(highlightEl, {
        y: -40,
        opacity: 1,
      });

      gsap.set([title, body], {
        y: 24,
        opacity: 0,
      });
    };

    // ====================================
    // FLOATING SCROLL EFFECT
    // ====================================

    const setupScrollFloat = (metrics) => {
      scrollTl?.kill();

      scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: reveal,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      scrollTl.fromTo(
        highlightEl,
        {
          y: 0,
        },
        {
          y: metrics.boxScrollY,
          ease: "none",
        }
      );
    };

    // ====================================
    // REVEAL ANIMATION
    // ====================================

    const playReveal = (metrics) => {
      revealTl?.kill();

      const title = highlightEl.querySelector(
        ".about-banner__highlight-title"
      );

      const body = highlightEl.querySelector(
        ".about-banner__highlight-body"
      );

      resetState();

      revealTl = gsap.timeline({
        defaults: {
          ease: "power2.out",
        },
      });

      // YEAR
      revealTl.to(
        yearEl,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1.6,
        },
        0
      );

      // ORANGE BOX
      revealTl.to(
        highlightEl,
        {
          y: metrics.boxLoadY,
          duration: 1.5,
        },
        0
      );

      // TITLE
      revealTl.to(
        title,
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
        },
        0.18
      );

      // BODY
      revealTl.to(
        body,
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
        },
        0.28
      );
    };

    // ====================================
    // BUILD
    // ====================================

    const build = () => {
      revealTl?.kill();
      scrollTl?.kill();
      trigger?.kill();

      const metrics = measureRevealMetrics(
        stageEl,
        highlightEl,
        yearEl
      );

      resetState();

      setupScrollFloat(metrics);

      trigger = ScrollTrigger.create({
        trigger: reveal,

        start: "top 78%",
        end: "bottom 20%",

        invalidateOnRefresh: true,

        onEnter: () => {
          playReveal(metrics);
        },

        onEnterBack: () => {
          playReveal(metrics);
        },

        onLeaveBack: () => {
          resetState();
        },
      });
    };

    // ====================================
    // GSAP CONTEXT
    // ====================================

    const ctx = gsap.context(() => {
      requestAnimationFrame(build);
    }, section);

    // ====================================
    // RESIZE
    // ====================================

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });

    resizeObserver.observe(highlightEl);

    // ====================================
    // CLEANUP
    // ====================================

    return () => {
      resizeObserver.disconnect();

      revealTl?.kill();
      scrollTl?.kill();
      trigger?.kill();

      ctx.revert();
    };
  }, [
    sectionRef,
    revealRef,
    yearRef,
    highlightRef,
  ]);
}