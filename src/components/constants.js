// components/calculator/constants.js

export const BUILD_TYPES = {
  "Residential – Economy": 1800,
  "Residential – Standard": 2500,
  "Residential – Premium": 3500,
  "Residential – Luxury": 5500,
  "Commercial – Office": 3000,
  "Commercial – Retail/Shop": 2200,
  "Commercial – Mall/Complex": 3800,
  "Industrial – Warehouse": 1200,
  "Industrial – Factory": 1800,
  "Renovation – Partial": 900,
  "Renovation – Full": 1600,
};

export const FINISH_LEVELS = {
  Economy: { mul: 1.0, desc: "Basic plaster, ceramic tiles, standard fixtures" },
  Standard: { mul: 1.3, desc: "Vitrified tiles, modular kitchen, good paint" },
  Premium: { mul: 1.65, desc: "Imported tiles, premium fittings, false ceiling" },
  Luxury: { mul: 2.2, desc: "Italian marble, smart home, designer interiors" },
};

export const FLOOR_OPTS = [
  { label: "G (Ground)", sur: 0 },
  { label: "G+1", sur: 0.04 },
  { label: "G+2", sur: 0.08 },
  { label: "G+3", sur: 0.13 },
  { label: "G+4 to G+7", sur: 0.2 },
  { label: "G+8+", sur: 0.3 },
];

export const GST_RATE = 0.05;
export const ARCHITECT_RATE = 0.06;
export const CONTINGENCY = 0.08;