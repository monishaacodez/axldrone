import { URL } from "node:url";
import { resolveStrapiOriginFromEnv } from "./src/lib/apiUrl.js";

/**
 * True on vercel.com builds & runtime (`VERCEL=1`).
 * Omit `output: "export"` on Vercel so Server Components + `fetch(..., { next: { revalidate } })`
 * run on each request/deploy — static export only bakes API data at **build time** and ignores
 * most runtime env expectations.
 */
const isVercel = process.env.VERCEL === "1";
/** Force `output: "export"` on Vercel (e.g. pure static CDN + build-time CMS only). */
const forceStaticExportOnVercel = process.env.NEXT_FORCE_STATIC_EXPORT === "1";
/**
 * Static export breaks `next dev` for new dynamic segments (e.g. /products/axl-300/) unless
 * every slug existed at last `next build`. Skip export during `next dev` so Strapi slugs work immediately.
 */
const isDev = process.env.NODE_ENV === "development";
// const useStaticExport =
//   !isDev && !(isVercel && !forceStaticExportOnVercel);
const isAmplify = !!process.env.AWS_BRANCH;

const useStaticExport =
  !isAmplify && isVercel && forceStaticExportOnVercel;

function strapiRemotePatterns() {
  const patterns = [
    { protocol: "http", hostname: "localhost", port: "1337", pathname: "/**" },
    { protocol: "http", hostname: "127.0.0.1", port: "1337", pathname: "/**" },
  ];
  const raw = resolveStrapiOriginFromEnv();
  if (!raw) return patterns;
  try {
    const u = new URL(
      raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`,
    );
    patterns.push({
      protocol: u.protocol === "https:" ? "https" : "http",
      hostname: u.hostname,
      pathname: "/**",
      ...(u.port ? { port: String(u.port) } : {}),
    });
  } catch {
    /* ignore */
  }
  return patterns;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  ...(useStaticExport ? { output: "export" } : {}),
  trailingSlash: true,
  /**
   * Client navigations refetch RSC from the server (ISR cache), not a stale
   * in-memory router snapshot. Strapi is still hit only on server revalidate TTL.
   */
  experimental: {
    staleTimes: {
      dynamic: 0,
      static: 30,
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: strapiRemotePatterns(),
  },
};

export default nextConfig;
