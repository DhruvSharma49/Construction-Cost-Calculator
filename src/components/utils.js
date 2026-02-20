// components/calculator/utils.js

export const fmtINR = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export const fmtLakh = (n) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  return fmtINR(n);
};

export const toSqft = (val, unit) => {
  const n = parseFloat(val);
  if (unit === "sqm") return n * 10.764;
  if (unit === "gaj") return n * 9;
  return n;
};