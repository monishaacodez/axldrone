"use client";

import { useRef, useEffect } from "react";

export default function FaqItem({ faq, isActive, onToggle }) {
  const contentRef = useRef(null);

  useEffect(() => {
    if (!contentRef.current) return;

    if (isActive) {
      contentRef.current.style.height =
        contentRef.current.scrollHeight + "px";
    } else {
      contentRef.current.style.height = "0px";
    }
  }, [isActive]);

  return (
    <div
      className={`faq-item ${isActive ? "active" : ""}`}
      onClick={onToggle}
    >
      <div className="faq-question">
        <span>{faq.question}</span>
        <span className="icon"></span>
      </div>

      <div ref={contentRef} className="faq-answer">
        <p>{faq.answer}</p>
      </div>
    </div>
  );
}