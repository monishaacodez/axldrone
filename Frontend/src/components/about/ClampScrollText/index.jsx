"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./_clamp-scroll-text.scss";

export default function ClampScrollText({
  children,
  className = "",
  bodyClassName = "clamp-scroll-text__body",
  wrapClassName = "clamp-scroll-text__wrap",
  hintClassName = "clamp-scroll-text__hint",
  dotClassName = "clamp-scroll-text__dot",
  dotMidClassName = "clamp-scroll-text__dot--mid",
  maxLines = 9,
  scrollEnabled = true,
}) {
  const bodyRef = useRef(null);
  const [canScroll, setCanScroll] = useState(false);
  const [atBottom, setAtBottom] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;

    const scrollable = el.scrollHeight > el.clientHeight + 2;
    const bottom =
      el.scrollHeight - el.scrollTop <= el.clientHeight + 2;

    setCanScroll(scrollable);
    setAtBottom(!scrollable || bottom);
  }, []);

  useEffect(() => {
    updateScrollState();

    const el = bodyRef.current;
    if (!el) return undefined;

    el.addEventListener("scroll", updateScrollState, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [children, updateScrollState]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || !scrollEnabled) return undefined;

    const handleWheel = (e) => {
      if (el.scrollHeight <= el.clientHeight + 2) return;

      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollHeight - el.scrollTop <= el.clientHeight + 2;

      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaY, left: 0, behavior: "auto" });
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, [children, scrollEnabled]);

  const wrapClass = [
    wrapClassName,
    canScroll && scrollEnabled && `${wrapClassName}--scrollable`,
    canScroll && scrollEnabled && atBottom && `${wrapClassName}--at-bottom`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={wrapClass}
      style={{ "--clamp-scroll-lines": maxLines }}
    >
      <div
        ref={bodyRef}
        className={[
          bodyClassName,
          !scrollEnabled && `${bodyClassName}--scroll-locked`,
        ]
          .filter(Boolean)
          .join(" ")}
        tabIndex={canScroll && scrollEnabled ? 0 : undefined}
        aria-label={
          canScroll && scrollEnabled ? "Scroll for more content" : undefined
        }
      >
        {children}
      </div>

      {canScroll && scrollEnabled ? (
        <div className={hintClassName} aria-hidden="true">
          <span className={dotClassName} />
          <span
            className={[dotClassName, dotMidClassName].filter(Boolean).join(" ")}
          />
          <span className={dotClassName} />
        </div>
      ) : null}
    </div>
  );
}
