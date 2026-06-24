/**
 * Shown when Strapi content cannot be loaded (via app/error.js or direct render).
 *
 * @param {{
 *   title?: string;
 *   message?: string;
 *   showSkeleton?: boolean;
 *   retryHref?: string;
 * }} props
 */
export default function CmsUnavailableState({
  title = "We are syncing page content",
  message = "We could not load fresh content from Strapi right now. Please refresh in a moment.",
  showSkeleton = false,
  retryHref = "",
}) {
  return (
    <main className="home-state-wrap">
      <section className="home-state-panel container">
        <div className="home-state-chip">Live CMS unavailable</div>
        <h1>{title}</h1>
        <p>{message}</p>
        <a className="home-state-btn" href={retryHref}>
          Retry
        </a>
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
