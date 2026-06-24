import LogoSlider from "./LogoSlider";
import HeadingBlock from "@/components/modules/SectionHeader";

export default function LogoSliderHeading({
  logos = [],
  title = "",
  desc = "",
  align = "center",
  showHeading = true,
  className = "",
  sliderClassName = "",
  ...rest
}) {
  const list = Array.isArray(logos) ? logos : [];
  if (list.length === 0) {
    return null;
  }

  return (
    <section className={`logo-slider-sec  ${className}`}>
      {showHeading && (title || desc) && (
        <HeadingBlock
          align={align}
          items={[
            {
              heading: title,
              desc: desc,
            },
          ]}
        />
      )}

      <div className="container">
        <LogoSlider logos={list} className={sliderClassName} {...rest} />
      </div>
      
    </section>
  );
}