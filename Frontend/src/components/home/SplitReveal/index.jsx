"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeadingBlock from "@/components/modules/SectionHeader";
import "./_split-reveal.scss";

gsap.registerPlugin(ScrollTrigger);

export default function SplitReveal({
  children,
  className = "",
  extraClass = "",
  subHead = "",
  as: Tag = "h1",
  splitextcreative = true,
}) {
  const textRef = useRef(null);
  const eyebrow = typeof subHead === "string" ? subHead.trim() : "";

  useEffect(() => {
    const el = textRef.current;

    if (!el || !splitextcreative) return;

    if (el.dataset.split === "true") return;
    el.dataset.split = "true";

    const splitTextToChars = () => {
      const walk = (node) => {
        const childNodes = Array.from(node.childNodes);

        childNodes.forEach((child) => {
          if (child.nodeType === 3) {
            const text = child.textContent;
            const fragment = document.createDocumentFragment();
            const tokens = text.split(/(\s+)/);

            tokens.forEach((token) => {
              if (!token) return;

              if (/^\s+$/.test(token)) {
                fragment.appendChild(document.createTextNode(token));
                return;
              }

              const wordSpan = document.createElement("span");
              wordSpan.className = "word";

              for (const char of token) {
                const span = document.createElement("span");
                span.className = "char";

                if (
                  child.parentNode &&
                  child.parentNode.classList.contains("highlight")
                ) {
                  span.classList.add("highlight");
                }

                span.textContent = char;
                wordSpan.appendChild(span);
              }

              fragment.appendChild(wordSpan);
            });

            child.parentNode.replaceChild(fragment, child);
          } else if (child.nodeType === 1) {
            walk(child);
          }
        });
      };

      walk(el);
    };

    splitTextToChars();

    const chars = el.querySelectorAll(".char");

    const anim = gsap.from(chars, {
      scrollTrigger: {
        trigger: el,
        start: "top 75%",
        end: "bottom 70%",
        scrub: 0.5,
      },
      opacity: 0.1,
      stagger: 0.04,
      ease: "power2.out",
    });

  //   return () => {
  //     anim.scrollTrigger?.kill();
  //     anim.kill();
  //     delete el.dataset.split;
  //   };
  // }, [splitextcreative]);
    return () => {
        anim.kill();
        delete el.dataset.split;
      };
    }, [splitextcreative]);

  return (
    <section
      className={["split-reveal-sec", className, extraClass]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? (
        <HeadingBlock
          align="left"
          animate={true}
          items={[
            {
              subHead: eyebrow,
            },
          ]}
        />
      ) : null}

      <div className="container">
        <div className="split-reveal-block">
          <Tag
            ref={textRef}
            className={`split-text ${splitextcreative ? "splitextcreative" : ""} ${className} ${extraClass}`}
          >
            {children}
          </Tag>
        </div>
      </div>
    </section>
  );
}
