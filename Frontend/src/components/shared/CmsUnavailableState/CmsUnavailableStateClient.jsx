"use client";

/**
 * Client wrapper for app/error.js retry handling.
 *
 * @param {{
 *   title?: string;
 *   message?: string;
 *   showSkeleton?: boolean;
 *   onRetry?: () => void;
 * }} props
 */
export default function CmsUnavailableStateClient({
  title = "We are syncing page content",
  message = "We could not load fresh content from Strapi right now. Please refresh in a moment.",
  showSkeleton = false,
  onRetry,
}) {
  function handleRetry() {
    if (typeof onRetry === "function") {
      onRetry();
      return;
    }
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  }

  return (
    <main className="home-state-wrap">
      <section className="home-state-panel container">
        <div className="home-state-chip">Live CMS unavailable</div>
        <h1>{title}</h1>
        <p>{message}</p>
        <button type="button" className="home-state-btn" onClick={handleRetry}>
          Retry
        </button>
        {showSkeleton ? (
          <div className="home-skeleton-grid" aria-hidden="true">
            <div className="sk sk-hero" />
            <div className="sk sk-title" />
            <div className="sk sk-body" />
            <div className="sk sk-card" />
            <div className="sk sk-card" />
            <div className="sk sk-card" />
          </div>
        ) : null}
      </section>
    </main>
  );
}
