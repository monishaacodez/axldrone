"use client";

import Link from "next/link";
import "./_actionBtn.scss";

/** Marker class: only actions with `file-download` in variant/className use native download. */
const FILE_DOWNLOAD_CLASS = "file-download";

/** `filled-btn` variant types → modifier class on `.primary-filled-btn`. */
export const FILLED_BTN_VARIANTS = {
  default: "",
  "white-filled": "white-filled",
  "white-filled-arrow": "white-filled-arrow",
};

const DEFAULT_FILLED_BTN_VARIANT = "white-filled-arrow";

function filledBtnModifierClass(variant) {
  if (variant === undefined || variant === null) {
    return FILLED_BTN_VARIANTS[DEFAULT_FILLED_BTN_VARIANT];
  }
  const key = String(variant).trim();
  if (!key || key === "default") {
    return FILLED_BTN_VARIANTS.default;
  }
  if (Object.hasOwn(FILLED_BTN_VARIANTS, key)) {
    return FILLED_BTN_VARIANTS[key];
  }
  return key;
}

function hasFileDownloadMarker(classNames) {
  if (!classNames || typeof classNames !== "string") return false;
  return classNames.trim().split(/\s+/).includes(FILE_DOWNLOAD_CLASS);
}

function wantsNativeFileDownload(item, variantOrLinkClass) {
  const wantsDownload =
    item.download === true || typeof item.download === "string";
  return hasFileDownloadMarker(variantOrLinkClass) && wantsDownload;
}

function downloadAnchorProps(item) {
  return item.download === true
    ? { download: "" }
    : { download: item.download };
}

function linkNavigationProps(openInNewTab) {
  if (openInNewTab) {
    return { target: "_blank", rel: "noopener noreferrer" };
  }
  return {};
}

function renderHrefElement({
  href,
  className,
  openInNewTab,
  downloadProps = {},
  children,
  key,
}) {
  const label = children;

  if (!href) {
    return (
      <span key={key} className={className} role="presentation">
        {label}
      </span>
    );
  }

  if (Object.keys(downloadProps).length > 0) {
    return (
      <a
        key={key}
        href={href}
        className={className}
        {...downloadProps}
        {...linkNavigationProps(openInNewTab)}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      key={key}
      href={href}
      className={className}
      {...linkNavigationProps(openInNewTab)}
    >
      {label}
    </Link>
  );
}

function renderBorderBtn(item, i) {
  const firstClass = item.firstClass || "";
  const secondClass = item.secondClass || "";
  const variant = item.variant || "";
  const href = typeof item.link === "string" ? item.link.trim() : "";
  const classNameBtn = `primary-border-btn ${variant} ${firstClass} ${secondClass}`.trim();
  const label = <span>{item.text}</span>;
  const downloadProps = wantsNativeFileDownload(item, variant)
    ? downloadAnchorProps(item)
    : {};

  return renderHrefElement({
    key: i,
    href,
    className: classNameBtn,
    openInNewTab: Boolean(item.openInNewTab),
    downloadProps,
    children: label,
  });
}

function renderFilledBtn(item, i) {
  const variantKey =
    item.variant === undefined || item.variant === null
      ? DEFAULT_FILLED_BTN_VARIANT
      : String(item.variant).trim() || "default";
  const modifierClass = filledBtnModifierClass(item.variant);
  const extraClass =
    typeof item.firstClass === "string" ? item.firstClass.trim() : "";
  const href = typeof item.link === "string" ? item.link.trim() : "";
  const classNameBtn = [
    "primary-filled-btn",
    modifierClass,
    extraClass,
  ]
    .filter(Boolean)
    .join(" ");
  const label = <span>{item.text}</span>;
  const downloadProps = wantsNativeFileDownload(item, variantKey)
    ? downloadAnchorProps(item)
    : {};

  return renderHrefElement({
    key: i,
    href,
    className: classNameBtn,
    openInNewTab: Boolean(item.openInNewTab),
    downloadProps,
    children: label,
  });
}

export default function ActionButtons({ actions = [], className = "" }) {
  const list = (Array.isArray(actions) ? actions : []).filter(
    (item) => item && typeof item.text === "string" && item.text.trim(),
  );

  return (
    <div className={`common-btn-blk ${className}`}>
      {list.map((item, i) => {
        if (item.type === "border-btn") {
          return renderBorderBtn(item, i);
        }

        if (item.type === "filled-btn") {
          return renderFilledBtn(item, i);
        }

        const linkClass = item.className || "";
        const href = typeof item.link === "string" ? item.link.trim() : "";
        const classNameLink = `primary-action-link ${linkClass}`.trim();
        const downloadProps = wantsNativeFileDownload(item, linkClass)
          ? downloadAnchorProps(item)
          : {};

        return renderHrefElement({
          key: i,
          href,
          className: classNameLink,
          openInNewTab: Boolean(item.openInNewTab),
          downloadProps,
          children: item.text,
        });
      })}
    </div>
  );
}
