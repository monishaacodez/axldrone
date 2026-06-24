"use client";

import Image from "next/image";
import HeadingBlock from "@/components/modules/SectionHeader";
import "./_rent-drone-intro.scss";

function getSizeClass(size) {
  if (!size || size === "small") return "";
  if (size === "cta") return "rdi-cell--cta-span";
  return `rdi-cell--${size}`;
}

function getImageSizes(size) {
  switch (size) {
    case "wide":
    case "cta":
      return "(max-width: 575px) 100vw, (max-width: 991px) 50vw, 488px";
    case "tall":
    case "medium":
      return "(max-width: 575px) 100vw, (max-width: 991px) 50vw, 396px";
    default:
      return "(max-width: 575px) 100vw, (max-width: 991px) 50vw, 240px";
  }
}

export default function RentDroneIntro({ header = null, bentoItems = [] }) {
  const heading = header?.heading?.trim() || "";
  const desc = header?.desc?.trim() || "";
  const actions = Array.isArray(header?.actions) ? header.actions : [];
  const items = Array.isArray(bentoItems) ? bentoItems : [];

  const hasHeader = Boolean(heading || desc || actions.length);
  const hasGrid = items.length > 0;

  if (!hasHeader && !hasGrid) {
    return null;
  }

  return (
    <section className="rent-drone-intro">
      {hasHeader ? (
        <HeadingBlock
          align="center"
          showActions={actions.length > 0}
          headingTag="h1"
          items={[
            {
              heading,
              desc,
              actions,
            },
          ]}
        />
      ) : null}

      {hasGrid ? (
        <div className="container">
          <div className="rent-drone-intro__grid">
            {items.map((item) => {
              const sizeClass = getSizeClass(item.size);
              const style = { gridArea: item.gridArea };

              if (item.type === "cta") {
                return (
                  <div
                    key={item.id}
                    className={`rdi-cell rdi-cell--cta ${sizeClass}`.trim()}
                    style={style}
                  >
                    <div className="rdi-cta__content">
                      {item.icon ? (
                        <div className="rdi-cta__icon">
                          <Image
                            src={item.icon}
                            alt=""
                            width={35}
                            height={35}
                            aria-hidden
                          />
                        </div>
                      ) : null}
                      {item.title ? (
                        <div className="rdi-cta__title">{item.title}</div>
                      ) : null}
                      {item.desc ? (
                        <div className="rdi-cta__desc">{item.desc}</div>
                      ) : null}
                    </div>
                  </div>
                );
              }

              if (!item.image) return null;

              return (
                <div
                  key={item.id}
                  className={`rdi-cell rdi-cell--img ${sizeClass}`.trim()}
                  style={style}
                >
                  <Image
                    src={item.image}
                    alt={item.alt || ""}
                    fill
                    sizes={getImageSizes(item.size)}
                    className="bg-img"
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}
