/**
 * Parses stat display strings like "10+", "300+", "03", "29".
 */
export function parseStatValue(raw) {
  const str = String(raw ?? "").trim();
  const match = str.match(/^(\d+)(.*)$/);

  if (!match) {
    return { end: 0, suffix: str, pad: 0 };
  }

  const [, digits, suffix] = match;
  const end = parseInt(digits, 10);
  const pad =
    digits.length > String(end).length ? digits.length : 0;

  return { end, suffix, pad };
}

export function formatStatValue(value, { suffix, pad }) {
  const int = Math.round(value);
  const numStr = pad > 0 ? String(int).padStart(pad, "0") : String(int);
  return `${numStr}${suffix}`;
}
