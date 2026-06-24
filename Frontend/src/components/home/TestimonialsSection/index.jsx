"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "./_testimonial.scss";

export default function TestimonialSlider({ data = [] }) {
  const items = Array.isArray(data)
    ? data.filter(
        (item) => typeof item?.quote === "string" && item.quote.trim()
      )
    : [];

  const swiperRef = useRef(null);
  const sectionRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!swiperRef.current) return;

        if (entry.isIntersecting) {
          swiperRef.current.autoplay?.start();
          setIsActive(true);
        } else {
          swiperRef.current.autoplay?.stop();
          setIsActive(false);
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // ✅ Condition AFTER hooks
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={`testimonial-sec ${isActive ? "is-active" : ""}`}
      ref={sectionRef}
    >
      <div className="container">
       <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            fadeEffect={{ crossFade: true }} // ✅ FIX
            loop={true}
            speed={800}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
        >
          {items.map((item, i) => (
            <SwiperSlide key={item.name || i}>
                <div className="testimonial-item">

                <div className="icon"></div>

                <div className="testimonial-content">

                    <div className="quote">“{item.quote}”</div>

                    <div className="author">
                    <div className="text">
                        {item.name?.trim() ? (
                          <div className="auth-name">{item.name}</div>
                        ) : null}
                        {item.role?.trim() ? <span>{item.role}</span> : null}
                    </div>

                    {item.image && (
                        <Image
                        src={item.image}
                        alt={
                      typeof item.imageAlt === "string" && item.imageAlt.trim()
                        ? item.imageAlt.trim()
                        : ""
                    }
                        width={70}
                        height={70}
                        className="avatar" // ✅ added class
                        />
                    )}
                    </div>

                </div>
                </div>
            </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </section>
  );
}