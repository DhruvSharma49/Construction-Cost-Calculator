import { BUILD_TYPES, FINISH_LEVELS, FLOOR_OPTS, ADD_ONS, GST_RATE, ARCHITECT_RATE, CONTINGENCY } from "../data/buildTypes";
import { toSqft } from "./areaConverter";

/**
 * Core calculation engine
 * Returns full cost breakdown object or throws validation error
 *
 * @param {Object} inputs
 * @param {string} inputs.area           - raw area string
 * @param {string} inputs.areaUnit       - "sqft" | "sqm" | "gaj"
 * @param {string} inputs.buildType      - key from BUILD_TYPES
 * @param {string} inputs.finish         - key from FINISH_LEVELS
 * @param {number} inputs.floorIdx       - index into FLOOR_OPTS
 * @param {number} inputs.cityMul        - city cost multiplier
 * @param {Object} inputs.addOns         - { [key]: boolean }
 * @param {boolean} inputs.includeGST
 * @param {boolean} inputs.includeArchitect
 * @returns {{ error: string } | { ...result }}
 */
export const runCalculation = ({
  area, areaUnit, buildType, finish, floorIdx,
  cityMul, addOns, includeGST, includeArchitect,
}) => {
  // ── Validation ──────────────────────────────────────────────────────────────
  const rawArea = parseFloat(area);
  if (!area || isNaN(rawArea) || rawArea <= 0)
    return { error: "Area is required and must be greater than 0." };
  if (rawArea > 500_000)
    return { error: "Area seems too large. Please verify." };

  // ── Step 1: Base cost ───────────────────────────────────────────────────────
  const sqftArea  = toSqft(rawArea, areaUnit);
  const baseRate  = BUILD_TYPES[buildType];
  const finishMul = FINISH_LEVELS[finish].mul;
  const floorSur  = FLOOR_OPTS[floorIdx].sur;
  const baseCost  = sqftArea * baseRate * finishMul * (1 + floorSur) * cityMul;

  // ── Step 2: Architect fees ──────────────────────────────────────────────────
  const architectFee = includeArchitect ? baseCost * ARCHITECT_RATE : 0;

  // ── Step 3: Add-ons (location-adjusted) ────────────────────────────────────
  let addOnTotal = 0;
  const addOnBreakdown = [];
  ADD_ONS.forEach((a) => {
    if (addOns[a.key]) {
      const cost = a.fixed * cityMul;
      addOnTotal += cost;
      addOnBreakdown.push({ label: a.label, cost });
    }
  });

  // ── Step 4: Contingency ─────────────────────────────────────────────────────
  const subtotal    = baseCost + architectFee + addOnTotal;
  const contingency = subtotal * CONTINGENCY;

  // ── Step 5: GST ─────────────────────────────────────────────────────────────
  const preTax     = subtotal + contingency;
  const gst        = includeGST ? preTax * GST_RATE : 0;
  const grandTotal = preTax + gst;

  return {
    sqftArea,
    baseCost,
    architectFee,
    addOnTotal,
    addOnBreakdown,
    contingency,
    gst,
    grandTotal,
    perSqft:  grandTotal / sqftArea,
    lowEst:   grandTotal * 0.88,
    highEst:  grandTotal * 1.18,
  };
};