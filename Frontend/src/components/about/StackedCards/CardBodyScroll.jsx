"use client";

import { useEffect, useRef, useState } from "react";
import ClampScrollText from "@/components/about/ClampScrollText";

const DESKTOP_MQ = "(min-width: 991px)";

export default function CardBodyScroll({ children, className = "" }) {
  const wrapRef = useRef(null);
  const [scrollEnabled, setScrollEnabled] = useState(true);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;

    const update = () => {
      const isDesktop = window.matchMedia(DESKTOP_MQ).matches;

      if (!isDesktop) {
        setScrollEnabled(true);
        return;
      }

      const pin = wrap.closest(".stacked-cards__pin");
      setScrollEnabled(pin?.dataset.scrollActive === "true");
    };

    update();

    const pin = wrap.closest(".stacked-cards__pin");
    const observer = pin ? new MutationObserver(update) : null;

    observer?.observe(pin, {
      attributes: true,
      attributeFilter: ["data-scroll-active", "class"],
    });

    const mq = window.matchMedia(DESKTOP_MQ);
    mq.addEventListener("change", update);

    return () => {
      observer?.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={wrapRef} className="stacked-cards__body-scroll-host">
      <ClampScrollText
        scrollEnabled={scrollEnabled}
        wrapClassName="stacked-cards__body-wrap"
        bodyClassName="stacked-cards__card-body"
        hintClassName="stacked-cards__scroll-hint"
        dotClassName="stacked-cards__scroll-dot"
        dotMidClassName="stacked-cards__scroll-dot--mid"
        className={className}
        maxLines={9}
      >
        {children}
      </ClampScrollText>
    </div>
  );
}
