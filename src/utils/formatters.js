// ─── Currency Formatters ──────────────────────────────────────────────────────

/**
 * Format number as full INR currency string
 * e.g. 1500000 → "₹15,00,000"
 */
export const fmtINR = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

/**
 * Format number as short Indian notation
 * e.g. 15000000 → "₹1.50 Cr"
 *      1500000  → "₹15.00 L"
 *      50000    → "₹50,000"
 */
export const fmtLakh = (n) => {
  if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(2)} Cr`;
  if (n >= 100_000)    return `₹${(n / 100_000).toFixed(2)} L`;
  return fmtINR(n);
};