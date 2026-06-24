/**
 * Layout suspense fallback while route content resolves.
 */
export default function PageLoading() {
  return (
    <div
      className="site-page-loading"
      data-loading="true"
      aria-busy="true"
      aria-label="Loading page"
    />
  );
}
