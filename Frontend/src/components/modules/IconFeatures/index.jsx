import Image from "next/image";
import "./_iconfeature.scss";

export default function IconFeatures({ items = [], extraClass = "" }) {
  const list = Array.isArray(items)
    ? items.filter((item) => item && typeof item.icon === "string" && item.icon.trim())
    : [];
  if (list.length === 0) return null;

  return (
    <section
      className={["icon-features", extraClass].filter(Boolean).join(" ")}
      aria-label="Features"
    >
      <div className="container">
        <ul className="icon-features__grid">
          {list.map((item, index) => (
            <li
              key={item?.title ? `${item.title}-${index}` : `icon-feature-${index}`}
              className="icon-features__card"
            >
              <Image
                src={item?.icon ?? ""}
                alt={(item?.iconAlt && String(item.iconAlt).trim()) || item?.title || "Feature"}
                width={72}
                height={72}
                className="icon-features__icon"
              />
              <div className="icon-features__title">{item?.title ?? ""}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
