import Image from "next/image";
import "./_partner-logo-grid.scss";

export default function PartnerLogoGrid({ logos = [] }) {
  if (!logos.length) {
    return null;
  }

  return (
    <div className="partner-logo-grid" aria-label="Partner logos">
      <div className="partner-logo-grid__inner">
        {logos.map((logo, index) => {
          if (!logo?.src) {
            return null;
          }

          return (
            <article
              key={logo.id ?? `${logo.src}-${index}`}
              className="partner-logo-grid__card"
            >
                <a className="partner-logo-grid__card-media" href={logo.link || "#"} target="_blank" rel="noopener noreferrer">
                <Image
                  src={logo.src}
                  alt={logo.alt ?? ""}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 285px"
                  className="partner-logo-grid__card-image"
                />
                </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
