import { FaCalculator, FaCheckCircle } from "react-icons/fa";
import BarRow from "./BarRow";
import { BUILD_TYPES, FLOOR_OPTS } from "../data/buildTypes";
import { fmtINR, fmtLakh } from "../utils/formatters";

export default function ResultPanel({ result, buildType, finish, floorIdx, selectedCity, cityMul }) {

  if (!result) return <EmptyState />;

  const lineItems = [
    { label: "Base Construction Cost", val: result.baseCost },
    ...(result.architectFee > 0 ? [{ label: "Architect + Design Fees (6%)", val: result.architectFee }] : []),
    ...result.addOnBreakdown.map(a => ({ label: a.label, val: a.cost })),
    { label: "Contingency Reserve (8%)", val: result.contingency },
    ...(result.gst > 0 ? [{ label: "GST @ 5%", val: result.gst }] : []),
  ];

  const miniStats = [
    { label: "Cost / sqft", val: fmtINR(Math.round(result.perSqft)) },
    { label: "Base Rate", val: `₹${BUILD_TYPES[buildType].toLocaleString("en-IN")}/sqft` },
    { label: "Area", val: `${result.sqftArea.toFixed(0)} sqft` },
  ];

  return (
    <div className="bg-[#0f111a] border border-indigo-800/20 rounded-3xl shadow-2xl p-8 animate-[fadeUp_0.4s_ease_forwards]">

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <FaCheckCircle className="text-cyan-400 animate-pulse" size={16} />
          <h3 className="text-white font-bold text-lg font-inter tracking-wide">
            Cost Estimate Ready
          </h3>
        </div>
        <p className="text-neutral-400 text-[12px] font-inter leading-relaxed">
          {result.sqftArea.toFixed(0)} sqft · {buildType} · {finish} finish
          · {selectedCity} (×{cityMul.toFixed(2)})
          {FLOOR_OPTS[floorIdx].sur > 0 && ` · ${FLOOR_OPTS[floorIdx].label}`}
        </p>
      </div>

      {/* Grand Total */}
      <div className="bg-gradient-to-tr from-indigo-800/20 to-cyan-700/10 border border-cyan-400/20 rounded-2xl p-6 text-center mb-6 shadow-inner shadow-cyan-400/10">
        <p className="text-neutral-400 text-[12px] uppercase mb-1 tracking-widest font-inter">
          Total Estimated Cost
        </p>
        <p className="font-bebas text-cyan-400 leading-none mb-2 text-[56px] animate-[popUp_0.4s_ease_forwards]">
          {fmtLakh(result.grandTotal)}
        </p>
        <p className="text-neutral-400 text-[12px] font-inter">{fmtINR(Math.round(result.perSqft))} per sqft</p>
      </div>

      {/* Cost Distribution Bars */}
      <div className="mb-6">
        <p className="text-neutral-400 text-[11px] uppercase mb-3 font-semibold font-inter tracking-wider">
          Cost Distribution
        </p>
        <BarRow label="Base Construction" value={result.baseCost} total={result.grandTotal} color="linear-gradient(90deg, #4f46e5, #3b82f6)" />
        {result.architectFee > 0 && <BarRow label="Architect + Design (6%)" value={result.architectFee} total={result.grandTotal} color="linear-gradient(90deg, #6366f1, #22d3ee)" />}
        {result.addOnTotal > 0 && <BarRow label="Add-ons" value={result.addOnTotal} total={result.grandTotal} color="linear-gradient(90deg, #3b82f6, #06b6d4)" />}
        <BarRow label="Contingency (8%)" value={result.contingency} total={result.grandTotal} color="linear-gradient(90deg, #2563eb, #0ea5e9)" />
        {result.gst > 0 && <BarRow label="GST (5%)" value={result.gst} total={result.grandTotal} color="linear-gradient(90deg, #1d4ed8, #06b6d4)" />}
      </div>

      {/* Line-by-Line Breakdown */}
      <div className="border-t border-indigo-800/20 pt-3.5 mb-4">
        {lineItems.map((row, i) => (
          <div key={i} className="flex justify-between text-[13px] py-1.5 border-b border-indigo-800/10 font-inter">
            <span className="text-neutral-400">{row.label}</span>
            <span className="text-white font-semibold">{fmtLakh(row.val)}</span>
          </div>
        ))}

        <div className="flex justify-between pt-3 border-t border-indigo-800/30 mt-1">
          <span className="text-cyan-400 font-extrabold text-[15px] tracking-wider font-inter">GRAND TOTAL</span>
          <div className="text-right">
            <div className="text-cyan-400 font-extrabold text-[22px] font-inter">{fmtLakh(result.grandTotal)}</div>
            <div className="text-neutral-400 text-[11px] font-inter">{fmtINR(Math.round(result.grandTotal))}</div>
          </div>
        </div>
      </div>

      {/* Realistic Range */}
      <div className="bg-white/[0.02] border border-indigo-800/20 rounded-xl p-4 mb-5">
        <p className="text-[12px] leading-relaxed font-inter">
          <span className="text-neutral-400 font-semibold">Realistic Range: </span>
          <span className="text-cyan-400 font-bold">{fmtLakh(result.lowEst)}</span>
          <span className="text-neutral-500"> – </span>
          <span className="text-cyan-400 font-bold">{fmtLakh(result.highEst)}</span>
          <br />
          <span className="text-neutral-500 text-[11px]">
            Actual cost varies ±12–18% based on contractor, soil type, material brand & timeline.
          </span>
        </p>
      </div>

      {/* Mini Stats */}
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        {miniStats.map((s, i) => (
          <div key={i} className="bg-indigo-800/[0.05] border border-cyan-400/10 rounded-xl p-3 text-center hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-200">
            <div className="text-cyan-400 font-bold text-[13px] font-inter">{s.val}</div>
            <div className="text-neutral-400 text-[10px] mt-0.5 tracking-wide font-inter">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Print Button */}
      <button
        onClick={() => window.print()}
        className="w-full border border-cyan-400/25 bg-transparent text-cyan-400 py-3 rounded-xl font-bold text-[13px] cursor-pointer tracking-wider font-inter flex items-center justify-center gap-2 hover:border-cyan-400/50 hover:bg-cyan-400/[0.05] transition-all duration-200"
      >
        🖨 Print / Save as PDF
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="bg-[#0f111a] border border-indigo-800/20 rounded-2xl shadow-2xl p-12 flex flex-col items-center justify-center min-h-[340px] text-center animate-[fadeUp_0.4s_ease_forwards]">
      <div className="rounded-full bg-indigo-800/[0.05] border border-cyan-400/10 flex items-center justify-center mb-5 shadow-inner shadow-cyan-400/10 animate-pulse"
           style={{ width: 72, height: 72 }}>
        <FaCalculator size={28} className="text-[#1b1b2e]" />
      </div>
      <p className="text-neutral-400 text-[15px] leading-loose font-inter">
        Enter your <span className="text-cyan-400">area, type & finish</span>
        <br />on the left, then click <br />
        <strong className="text-cyan-400">Calculate</strong>
      </p>
      <p className="text-indigo-900 text-[11px] mt-4 tracking-widest font-inter">
        CITY RATES APPLIED AUTOMATICALLY
      </p>
    </div>
  );
}