"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import StatCounterItem from "./StatCounterItem";
import { DEFAULT_STATS_DATA } from "./defaultData";
import "./_stats-counter-grid.scss";

const viewportRepeat = {
  once: false,
  amount: 0.25,
  margin: "0px 0px -6% 0px",
};

export default function StatsCounterGrid({
  stats,
  data,
  extraClass = "",
  ariaLabel = "Company statistics",
}) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, viewportRepeat);
  const items = stats ?? data?.stats ?? DEFAULT_STATS_DATA;

  if (!items?.length) return null;

  return (
    <section
      ref={sectionRef}
      className={["stats-counter-grid", extraClass].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      <div className="container">
        <div className="stats-counter-grid__grid">
          {items.map((item, index) => (
            <StatCounterItem
              key={item.label}
              value={item.value}
              label={item.label}
              isActive={isInView}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
