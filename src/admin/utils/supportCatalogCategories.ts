export type SupportCategoryOption = {
  value: string;
  label: string;
};

/**
 * Read a nested value from Strapi edit-form data using a dot/bracket path.
 * @param {Record<string, unknown> | undefined} source
 * @param {string} path
 */
export function getValueAtPath(source: Record<string, unknown> | undefined, path: string) {
  if (!source || !path) return undefined;

  const parts = path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .filter(Boolean);

  let current: unknown = source;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

/**
 * Resolve the support-catalog block path from a product `categoryKey` field name.
 * e.g. `Blocks.0.products.2.categoryKey` → `Blocks.0`
 *
 * @param {string} fieldName
 */
export function resolveSupportCatalogPath(fieldName: string) {
  const normalized = fieldName.replace(/\[(\d+)\]/g, ".$1");
  const match = normalized.match(/^(.+)\.products\.\d+\.categoryKey$/i);
  return match?.[1] ?? "";
}

/**
 * Build dropdown options from sibling `categories` on the same support-catalog block.
 *
 * @param {Record<string, unknown> | undefined} formValues
 * @param {string} fieldName
 * @param {string} [currentValue]
 */
export function extractSupportCategoryOptions(
  formValues: Record<string, unknown> | undefined,
  fieldName: string,
  currentValue = "",
): SupportCategoryOption[] {
  const catalogPath = resolveSupportCatalogPath(fieldName);
  if (!catalogPath) return [];

  const catalog = getValueAtPath(formValues, catalogPath);
  if (!catalog || typeof catalog !== "object") return [];

  const categories = (catalog as Record<string, unknown>).categories;
  if (!Array.isArray(categories)) return [];

  const seen = new Set<string>();
  const options: SupportCategoryOption[] = [];

  for (const row of categories) {
    if (!row || typeof row !== "object") continue;
    const record = row as Record<string, unknown>;
    const key =
      typeof record.categoryKey === "string"
        ? record.categoryKey.trim()
        : typeof record.attributes === "object" &&
            record.attributes &&
            typeof (record.attributes as Record<string, unknown>).categoryKey === "string"
          ? String((record.attributes as Record<string, unknown>).categoryKey).trim()
          : "";
    if (!key || seen.has(key)) continue;

    const labelRaw =
      typeof record.label === "string"
        ? record.label.trim()
        : typeof record.attributes === "object" &&
            record.attributes &&
            typeof (record.attributes as Record<string, unknown>).label === "string"
          ? String((record.attributes as Record<string, unknown>).label).trim()
          : "";

    seen.add(key);
    options.push({ value: key, label: labelRaw || key });
  }

  const trimmedCurrent = typeof currentValue === "string" ? currentValue.trim() : "";
  if (trimmedCurrent && !seen.has(trimmedCurrent)) {
    options.unshift({
      value: trimmedCurrent,
      label: `${trimmedCurrent} (saved value)`,
    });
  }

  return options;
}
