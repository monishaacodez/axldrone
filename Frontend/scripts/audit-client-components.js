#!/usr/bin/env node
"use strict";

/**
 * Lists "use client" files that may be unnecessary (no hooks / browser APIs).
 * Run: node scripts/audit-client-components.js
 */

const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "src");
const HOOK_RE =
  /\b(useState|useEffect|useLayoutEffect|useRef|useMemo|useCallback|useContext|useReducer|useId|useTransition|useDeferredValue|useSyncExternalStore|usePathname|useRouter|useSearchParams|useParams)\b/;
const BROWSER_RE =
  /\b(window|document|localStorage|sessionStorage|navigator|addEventListener)\b/;
const EVENT_RE = /\bon[A-Z][a-zA-Z]*\s*=/;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (name === "node_modules" || name === ".next") continue;
      walk(full, out);
    } else if (/\.(jsx|tsx|js|ts)$/.test(name)) {
      out.push(full);
    }
  }
  return out;
}

const candidates = [];

for (const file of walk(SRC)) {
  const text = fs.readFileSync(file, "utf8");
  if (!/^["']use client["'];?\s*$/m.test(text.split("\n").slice(0, 3).join("\n"))) {
    continue;
  }
  const body = text.replace(/^["']use client["'];?\s*/m, "");
  const hasHook = HOOK_RE.test(body);
  const hasBrowser = BROWSER_RE.test(body);
  const hasEvent = EVENT_RE.test(body);
  if (!hasHook && !hasBrowser && !hasEvent) {
    candidates.push(path.relative(path.join(__dirname, ".."), file));
  }
}

console.log(`Client files (total): ${walk(SRC).filter((f) => fs.readFileSync(f, "utf8").includes("use client")).length}`);
console.log(`Possible unnecessary "use client" (${candidates.length}):`);
for (const rel of candidates.sort()) {
  console.log(`  - ${rel}`);
}
