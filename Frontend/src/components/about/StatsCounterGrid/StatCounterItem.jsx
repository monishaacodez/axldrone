"use client";

import useStatCountUp from "./useStatCountUp";

const STAGGER_MS = 120;

export default function StatCounterItem({ value, label, isActive, index = 0 }) {
  const { display } = useStatCountUp(value, {
    isActive,
    stagger: index * STAGGER_MS,
  });

  return (
    <div className="stats-counter-grid__stat">
      <div className="stats-counter-grid__stat-content">
        <span className="stats-counter-grid__stat-accent" aria-hidden="true" />
        <div className="stats-counter-grid__stat-value">{display}</div>
        <div className="stats-counter-grid__stat-label">{label}</div>
      </div>
    </div>
  );
}
