import ProductCard from "./ProductCard";
import HeadingBlock from "@/components/modules/SectionHeader";
import { groupOurDroneCards } from "@/lib/ourDronesLayout";
import "./_product-grid.scss";

function visibleLinks(links) {
  if (!Array.isArray(links)) return [];
  return links.filter(
    (l) => l && typeof l.text === "string" && l.text.trim(),
  );
}

export default function ProductGrid({ cms }) {
  const drones = (cms?.drones || []).filter((d) => d?.image);
  if (!drones.length) {
    return null;
  }

  const heading = typeof cms?.sectionTitle === "string" ? cms.sectionTitle.trim() : "";
  const desc = typeof cms?.description === "string" ? cms.description.trim() : "";
  const rows = groupOurDroneCards(drones);
  const headingItems = heading || desc ? [{ heading, desc }] : [];

  return (
    <section className="product-grid">
      {headingItems.length > 0 ? (
        <HeadingBlock align="left-align" animate items={headingItems} />
      ) : null}
      <div className="product-grid-container">
        {rows.map((row) => (
          <div key={row.key} className={row.className}>
            {row.cards.map((d, j) => (
              <ProductCard
                key={`${row.key}-${d.title || "card"}-${j}`}
                title={d.title}
                desc={d.desc}
                image={d.image}
                imageAlt={d.imageAlt}
                variant={d.variant === "large" ? "large" : "small"}
                theme={d.theme || "dark"}
                links={visibleLinks(d.links)}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
