// ─── Construction Type Base Rates (₹/sqft) ───────────────────────────────────
// Source: CPWD Schedule of Rates 2024, NBO India
export const BUILD_TYPES = {
  "Residential – Economy":     1800,
  "Residential – Standard":    2500,
  "Residential – Premium":     3500,
  "Residential – Luxury":      5500,
  "Commercial – Office":       3000,
  "Commercial – Retail/Shop":  2200,
  "Commercial – Mall/Complex": 3800,
  "Industrial – Warehouse":    1200,
  "Industrial – Factory":      1800,
  "Renovation – Partial":       900,
  "Renovation – Full":         1600,
};

// ─── Interior Finish Multipliers ─────────────────────────────────────────────
export const FINISH_LEVELS = {
  "Economy":  { mul: 1.00, desc: "Basic plaster, ceramic tiles, standard fixtures" },
  "Standard": { mul: 1.30, desc: "Vitrified tiles, modular kitchen, good paint" },
  "Premium":  { mul: 1.65, desc: "Imported tiles, premium fittings, false ceiling" },
  "Luxury":   { mul: 2.20, desc: "Italian marble, smart home, designer interiors" },
};

// ─── Floor Surcharges ─────────────────────────────────────────────────────────
export const FLOOR_OPTS = [
  { label: "G (Ground)", sur: 0.00 },
  { label: "G+1",        sur: 0.04 },
  { label: "G+2",        sur: 0.08 },
  { label: "G+3",        sur: 0.13 },
  { label: "G+4 to G+7",sur: 0.20 },
  { label: "G+8+",       sur: 0.30 },
];

// ─── Optional Add-ons ─────────────────────────────────────────────────────────
export const ADD_ONS = [
  { key: "parking",   label: "Covered Car Parking",    note: "₹3–4 lakh per slot",     fixed: 350000  },
  { key: "lift",      label: "Passenger Elevator",     note: "~₹8–12 lakh installed",  fixed: 1000000 },
  { key: "solar",     label: "Solar Rooftop (5 kW)",   note: "~₹3–3.5 lakh installed", fixed: 325000  },
  { key: "rainwater", label: "Rainwater Harvesting",   note: "~₹80K–1.2 lakh",         fixed: 100000  },
  { key: "cctv",      label: "CCTV + Security System", note: "~₹60K–1 lakh",           fixed: 80000   },
  { key: "generator", label: "DG Backup Generator",    note: "~₹4–6 lakh installed",   fixed: 500000  },
];

// ─── Calculation Constants ────────────────────────────────────────────────────
export const GST_RATE       = 0.05;  // 5%  GST on construction services
export const ARCHITECT_RATE = 0.06;  // 6%  Architect + structural design
export const CONTINGENCY    = 0.08;  // 8%  Labour / material contingency