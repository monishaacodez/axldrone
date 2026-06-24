import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { STRAPI_TAG_ALL } from "@/lib/strapiCache";
import {
  resolveEntrySlugPaths,
  resolveRevalidateTargets,
} from "@/lib/strapiRevalidateMap";

export const dynamic = "force-dynamic";

function resolveSecret() {
  return (
    process.env.STRAPI_REVALIDATE_SECRET?.trim() ||
    process.env.REVALIDATION_SECRET?.trim() ||
    ""
  );
}

/**
 * @param {Request} request
 */
function isAuthorized(request) {
  const secret = resolveSecret();
  if (!secret) return false;

  const url = new URL(request.url);
  const querySecret = url.searchParams.get("secret")?.trim();
  if (querySecret === secret) return true;

  const auth = request.headers.get("authorization")?.trim();
  if (auth === `Bearer ${secret}`) return true;

  const headerSecret = request.headers.get("x-revalidate-secret")?.trim();
  return headerSecret === secret;
}

/**
 * Strapi webhook or manual revalidation.
 *
 * Manual body: { "tags": ["strapi-home"], "paths": ["/"] }
 * Strapi body: { "model": "api::team.team", "entry": { "slug": "..." } }
 */
export async function POST(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const tags = new Set();
  const paths = new Set();

  if (Array.isArray(body.tags)) {
    for (const t of body.tags) {
      if (typeof t === "string" && t.trim()) tags.add(t.trim());
    }
  }

  if (Array.isArray(body.paths)) {
    for (const p of body.paths) {
      if (typeof p === "string" && p.trim()) paths.add(normalizePath(p));
    }
  }

  const model =
    typeof body.model === "string"
      ? body.model
      : typeof body.uid === "string"
        ? body.uid
        : typeof body?.event?.model === "string"
          ? body.event.model
          : "";

  const entry =
    body.entry && typeof body.entry === "object"
      ? body.entry
      : body?.event?.entry && typeof body.event.entry === "object"
        ? body.event.entry
        : null;

  const mapped = resolveRevalidateTargets(model);
  if (mapped) {
    for (const t of mapped.tags) tags.add(t);
    for (const p of mapped.paths) paths.add(normalizePath(p));
  }

  for (const p of resolveEntrySlugPaths(model, entry)) {
    paths.add(normalizePath(p));
  }

  if (tags.size === 0 && paths.size === 0) {
    tags.add(STRAPI_TAG_ALL);
  }

  for (const tag of tags) {
    revalidateTag(tag);
  }

  for (const path of paths) {
    revalidatePath(path);
  }

  return NextResponse.json({
    ok: true,
    revalidated: {
      tags: [...tags],
      paths: [...paths],
    },
  });
}

/**
 * @param {string} path
 */
function normalizePath(path) {
  const raw = path.trim();
  if (!raw) return "/";
  if (raw === "/") return "/";
  const withSlash = raw.endsWith("/") ? raw : `${raw}/`;
  return withSlash.startsWith("/") ? withSlash : `/${withSlash}`;
}
