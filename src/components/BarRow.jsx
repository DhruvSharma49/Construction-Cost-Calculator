import { fmtLakh } from "../utils/formatters";

/**
 * BarRow — horizontal progress bar with label and value
 * Used in the cost breakdown section of results
 */
export default function BarRow({ label, value, total, color }) {
  const pct = total > 0 ? Math.min(100, (value / total) * 100) : 0;

  return (
    <div className="mb-3">
      {/* Label + Value */}
      <div className="flex justify-between items-center mb-1 text-sm">
        <span className="text-neutral-400 font-medium">{label}</span>
        <span className="text-white font-semibold">{fmtLakh(value)}</span>
      </div>

      {/* Bar Track */}
      <div className="h-2.5 bg-neutral-800 rounded-full overflow-hidden relative">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${pct}%`,
            background: color,
            boxShadow: `0 0 8px ${color}`, // subtle glow
          }}
        />
      </div>
    </div>
  );
}