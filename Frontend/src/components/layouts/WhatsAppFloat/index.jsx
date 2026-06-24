"use client";

import Link from "next/link";
import "./_whatsapp-float.scss";

const WHATSAPP_ICON_SRC = "/images/whatsapp.svg";
const CONTACT_FALLBACK_HREF = "/contact/";

function buildWhatsAppHref(phone, message) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return null;
  const params = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${params}`;
}

/**
 * Fixed WhatsApp CTA on all pages — "Hello!" text, icon on the right.
 * Phone from Strapi Global `whatsappNumber`, else `NEXT_PUBLIC_WHATSAPP_NUMBER`.
 */
export default function WhatsAppFloat({
  label = "Hello!",
  message = "Hello!",
  phone,
}) {
  const resolvedPhone =
    phone?.trim() || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
  const whatsappHref = buildWhatsAppHref(resolvedPhone, message);
  const href = whatsappHref ?? CONTACT_FALLBACK_HREF;
  const opensWhatsApp = Boolean(whatsappHref);

  return (
    <Link
      href={href}
      className="whatsapp-float"
      {...(opensWhatsApp
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      aria-label={
        opensWhatsApp
          ? `${label} — Chat on WhatsApp`
          : `${label} — Contact us`
      }
    >
      <span className="whatsapp-float__text">{label}</span>
      <span className="whatsapp-float__icon">
        <img
          src={WHATSAPP_ICON_SRC}
          alt=""
          width={37}
          height={37}
          className="whatsapp-float__icon-img"
          decoding="async"
          aria-hidden
        />
      </span>
    </Link>
  );
}