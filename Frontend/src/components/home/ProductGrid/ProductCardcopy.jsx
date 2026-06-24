import Link from "next/link";

export default function ProductCard({
  title,
  desc,
  image,
  links = [],
  variant = "small",
  theme = "dark",
}) {
  return (
    <div className={`product-card ${variant} ${theme}`}>
      <div
        className="bg-img"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="overlay">
        <div className="product_title">{title}</div>
        <div className="product-desc">{desc}</div>

        <div className="actions">
          {links.map((l, i) => (
            <Link
              key={i}
              href={l.link || "#"}
              className={`primary-action-link ${l.className || ""}`}
            >
              {l.text}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}