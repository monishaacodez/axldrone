import PartnerIntro from "../PartnerIntro";
import PartnerLogoGrid from "../PartnerLogoGrid";
import "./_partner-section.scss";

function hasIntroContent(intro) {
  if (!intro) {
    return false;
  }

  return Boolean(intro.heading || intro.desc || intro.image?.src);
}

export default function PartnerSection({ intro, logos = [] }) {
  const showIntro = hasIntroContent(intro);
  const showLogos = logos.length > 0;

  if (!showIntro && !showLogos) {
    return null;
  }

  return (
    <section className="partner-section">
      <div className="container">
        {showIntro ? <PartnerIntro {...intro} /> : null}
        {showLogos ? <PartnerLogoGrid logos={logos} /> : null}
      </div>
    </section>
  );
}
