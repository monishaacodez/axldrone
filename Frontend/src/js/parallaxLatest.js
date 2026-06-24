import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function clampIntensity(value, fallback = 0.12) {
  const numeric = Number.isFinite(value) ? value : fallback;
  return gsap.utils.clamp(-0.4, 0.4, numeric);
}

export const DATA_PARALLAX_ON = "0.3";

export function dataParallaxAttr(parallax) {
  if (parallax === true) return DATA_PARALLAX_ON;
  if (typeof parallax === "number" && Number.isFinite(parallax))
    return String(parallax);
  return undefined;
}

function createSmoothParallaxTween(target, {
  intensity = 0.12,
  start = "top bottom",
  end = "bottom top",
  scrub = 1.6,
  trigger = target,
} = {}) {
  const safeIntensity = clampIntensity(intensity);

  gsap.killTweensOf(target);

  return gsap.fromTo(
    target,
    { y: 0, force3D: true },
    {
      y: () => target.offsetHeight * safeIntensity,
      ease: "none",
      immediateRender: false,
      overwrite: "auto",
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub,
        markers: false,
        invalidateOnRefresh: true,
      },
    }
  );
}

export function initElementParallax(el, options = {}) {
  if (typeof window === "undefined" || !el) return () => {};

  const intensity = clampIntensity(
    options.intensity ?? parseFloat(el.dataset.parallax),
    0.12
  );

  const tween = createSmoothParallaxTween(el, {
    intensity,
    start: options.start ?? "top bottom",
    end: options.end ?? "bottom top",
    scrub: options.scrub ?? 1.5,
    trigger: options.trigger ?? el,
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

export function initParallax() {
  if (typeof window === "undefined") return () => {};

  const elements = document.querySelectorAll("[data-parallax], .parallax");
  if (!elements.length) return () => {};

  const cleanups = [];

  elements.forEach((el) => {
    if (!el) return;

    const intensity = clampIntensity(parseFloat(el.dataset.parallax), 0.12);
    cleanups.push(
      initElementParallax(el, {
        intensity,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        trigger: el,
      })
    );
  });

  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}

/** Footer scroll parallax — translateY + scale only (no translate3d). */
const FOOTER_BG_Y = { start: -100, mid: -57.1861, end: 100 };
const FOOTER_FIGURE_Y = { start: 150, mid: 117.89, end: 0 };
const FOOTER_BG_SCALE = 1.2;
/** Seconds for scroll-linked motion to ease; higher = smoother/laggier. */
const FOOTER_SCRUB = 1.6;

function setFooterBgTransform(el, y) {
  el.style.transform = `translateY(${y}px) scale(${FOOTER_BG_SCALE})`;
}

function setFooterFigureTransform(el, y) {
  el.style.transform = Math.abs(y) < 0.001 ? "none" : `translateY(${y}px)`;
}

function applyFooterMotion(bg, figure, motion) {
  if (bg) setFooterBgTransform(bg, motion.bgY);
  if (figure) setFooterFigureTransform(figure, motion.figY);
}

export function initFooterFigureReveal(rootEl) {
  if (typeof window === "undefined" || !rootEl) return () => {};

  const visual = rootEl.querySelector(".footer-visual");
  const scene = visual?.querySelector(".footer-scene");
  const bg = visual?.querySelector(".footer-bg");
  const figure = visual?.querySelector(".footer-bg__figure");
  if (!bg && !figure) return () => {};

  if (scene) {
    scene.style.transform = "none";
  }

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    if (bg) setFooterBgTransform(bg, 0);
    if (figure) setFooterFigureTransform(figure, 0);
    return () => {};
  }

  const motion = {
    bgY: FOOTER_BG_Y.start,
    figY: FOOTER_FIGURE_Y.start,
  };

  applyFooterMotion(bg, figure, motion);

  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: rootEl,
      start: "top bottom",
      end: "bottom bottom",
      scrub: FOOTER_SCRUB,
      invalidateOnRefresh: true,
      fastScrollEnd: true,
    },
    onUpdate: () => applyFooterMotion(bg, figure, motion),
  });

  timeline
    .to(motion, {
      bgY: FOOTER_BG_Y.mid,
      figY: FOOTER_FIGURE_Y.mid,
      duration: 1,
    })
    .to(motion, {
      bgY: FOOTER_BG_Y.end,
      figY: FOOTER_FIGURE_Y.end,
      duration: 1,
    });

  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
    if (bg) bg.style.removeProperty("transform");
    if (figure) figure.style.removeProperty("transform");
    if (scene) scene.style.removeProperty("transform");
  };
}
