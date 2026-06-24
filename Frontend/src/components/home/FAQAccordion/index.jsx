"use client";

import { useState } from "react";
import ActionButtons from "../../UI/ActionButton";
import "./_faq.scss";
import FaqItem from "./FaqItem";

export default function Faqblock({
  title = "",
  desc = "",
  faqs = [],
  ctaTitle = "",
  ctaDescription = "",
  ctaButtonText = "",
  ctaButtonLink = "",
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const faqList = Array.isArray(faqs) ? faqs : [];
  const hasCta =
    Boolean(ctaTitle?.trim()) ||
    Boolean(ctaDescription?.trim()) ||
    Boolean(ctaButtonText?.trim());

  if (faqList.length === 0) {
    return null;
  }

  return (
    <section className="faq-block">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-head-block">
            <div className="heading-wrap">
              {title?.trim() ? <h2>{title}</h2> : null}
              {desc?.trim() ? <p>{desc}</p> : null}
            </div>

            {hasCta ? (
              <div className="contact-blk">
                {ctaTitle?.trim() ? <div className="cnct-head">{ctaTitle}</div> : null}
                {ctaDescription?.trim() ? <div className="cnct-desc">{ctaDescription}</div> : null}
                {ctaButtonText?.trim() ? (
                  <ActionButtons
                    actions={[
                      {
                        type: "border-btn",
                        text: ctaButtonText,
                        link: typeof ctaButtonLink === "string" ? ctaButtonLink.trim() : "",
                        variant: "orange-border",
                      },
                    ]}
                  />
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="faq-item-block">
            {faqList.map((faq, index) => (
              <FaqItem
                key={index}
                faq={faq}
                isActive={activeIndex === index}
                onToggle={() => toggleFAQ(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
