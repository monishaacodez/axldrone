"use client";

import ServiceCard from "./ServiceCard";
import "./_rent-drone-services.scss";

export default function RentDroneServices({ items = [] }) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="rent-drone-services" aria-label="Drone rental services">
      <div className="container">
        <div className="rent-drone-services__grid">
          {items.map((item, index) => (
            <ServiceCard
              key={item.id}
              index={index}
              title={item.title}
              desc={item.desc}
              image={item.image}
              href={item.href ?? item.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
