/**
 * CMS slug/detail routes must not serve stale ISR HTML after unpublish in Strapi.
 * Next.js requires a literal in each page file (imports are not statically analyzable):
 *   export const revalidate = 0;
 */
export const cmsSlugRouteRevalidate = 0;
