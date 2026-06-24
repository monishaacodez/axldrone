"use client";

import "./_contact-location-list.scss";

export default function ContactLocationList({ locations = [] }) {
  if (!locations.length) return null;

  return (
    <section className="contact-location-list">
      <div className="container">
        <div className="contact-location-inner">
          <div className="locations-grid">
            {locations.map((loc) => (
              <div className="loc-card" key={loc.title}>
                <div className="loc-head">
                  <h4>{loc.title}</h4>
                </div>
                <div className="loc-body">
                  {loc.lines.map((line, index) => (
                    <p key={`${loc.title}-${index}`}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
