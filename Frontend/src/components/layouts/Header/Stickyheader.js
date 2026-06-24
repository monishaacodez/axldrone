"use client";
import { useEffect } from "react";

export default function useStickyHeader() {
  useEffect(() => {
    const header = document.querySelector(".header_block");
    const body = document.body;
    const stickyStart = 60;
    let lastScrollY = window.scrollY;

    if (!header) return; // Safety check

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY;

      if (currentScrollY > stickyStart) {
        header.classList.add("is-sticky");
        body.classList.add("header-scrolled");

        if (isScrollingDown) {
          header.classList.remove("is-visible");
          header.classList.add("is-hidden");
        } else {
          header.classList.remove("is-hidden");
          header.classList.add("is-visible");
        }
      } else {
        header.classList.remove("is-sticky");
        header.classList.remove("is-hidden");
        header.classList.remove("is-visible");
        body.classList.remove("header-scrolled");
      }

      lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
}
