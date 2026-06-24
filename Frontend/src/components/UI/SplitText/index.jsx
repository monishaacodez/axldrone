"use client";

import React from "react";

export default function SplitText({
  as: Tag = "h2",
  className = "",
  children,
}) {
  return (
    <Tag className={["split-text", className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
