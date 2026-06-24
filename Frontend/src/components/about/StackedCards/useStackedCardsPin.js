import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PIN_SELECTOR = ".stacked-cards__pin";
const SURFACE_SELECTOR = ".stacked-cards__pin-surface";
const DESKTOP_MQ = "(min-width: 991px)";

function resetCardsLayout(cards, root) {
  root.classList.remove("stacked-cards--desktop-stack");

  cards.forEach((card, index) => {
    const surface = card.querySelector(SURFACE_SELECTOR);
    gsap.set(card, { clearProps: "all" });
    if (surface) gsap.set(surface, { clearProps: "transform" });
    card.classList.remove("stacked-cards__pin--top");
    card.dataset.scrollActive = "true";
    card.style.removeProperty("z-index");
  });
}

export default function useStackedCardsPin(sectionRef, cardCount) {
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || cardCount < 1) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let mm;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(PIN_SELECTOR, root);
      if (!cards.length) return;

      mm = gsap.matchMedia();

      mm.add(DESKTOP_MQ, () => {
        root.classList.add("stacked-cards--desktop-stack");

        const stickDistance = 0;

        const lastCardST = ScrollTrigger.create({
          trigger: cards[cards.length - 1],
          start: "center center",
        });

        cards.forEach((card, index) => {
          const surface = card.querySelector(SURFACE_SELECTOR) ?? card;
          const scale = 1 - (cards.length - index) * 0.025;

          gsap.set(card, {
            autoAlpha: 1,
            visibility: "visible",
            pointerEvents: index === cards.length - 1 ? "auto" : "none",
          });
          card.style.zIndex = String(index + 1);
          card.dataset.scrollActive =
            index === cards.length - 1 ? "true" : "false";

          const scaleDown = gsap.to(surface, {
            scale,
            transformOrigin: "50% top",
            ease: "none",
          });

          ScrollTrigger.create({
            trigger: card,
            start: "center center",
            end: () => lastCardST.start + stickDistance,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
            fastScrollEnd: true,
            animation: scaleDown,
            toggleActions: "restart none none reverse",
            invalidateOnRefresh: true,
          });
        });

        ScrollTrigger.refresh();

        return () => {
          lastCardST.kill();
          resetCardsLayout(cards, root);
          ScrollTrigger.refresh();
        };
      });

      mm.add("(max-width: 990px)", () => {
        resetCardsLayout(cards, root);
        ScrollTrigger.refresh();
        return undefined;
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", refresh);
      mm?.revert();
      ctx.revert();
    };
  }, [cardCount]);
}
