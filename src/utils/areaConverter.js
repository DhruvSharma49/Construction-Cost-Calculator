// ─── Area Unit Converter ──────────────────────────────────────────────────────

/**
 * Convert any area unit to square feet
 * @param {number} val  - numeric value
 * @param {"sqft"|"sqm"|"gaj"} unit - input unit
 * @returns {number} area in sqft
 */
export const toSqft = (val, unit) => {
  const n = parseFloat(val);
  if (unit === "sqm")  return n * 10.764;   // 1 sq.m  = 10.764 sqft
  if (unit === "gaj")  return n * 9;         // 1 Gaj   = 9 sqft
  return n;                                  // already sqft
};

/**
 * Given sqft, return all three display equivalents
 */
export const allUnits = (sqft) => ({
  sqft: sqft.toFixed(0),
  sqm:  (sqft * 0.0929).toFixed(1),
  gaj:  (sqft / 9).toFixed(1),
});