import { BUILD_TYPES } from "../data/buildTypes";

/**
 * RateReferenceCard — shows all 2024 CPWD base rates
 * Highlights the currently selected build type
 */
export default function RateReferenceCard({ activeBuildType }) {
  return (
    <div className="bg-[#141414] border border-white/[0.07] rounded-2xl shadow-2xl p-5">

      <h4 className="text-neutral-400 text-[11px] font-bold tracking-widest uppercase mb-3.5 font-inter">
        📋 2024 Base Rates Reference
      </h4>

      {Object.entries(BUILD_TYPES).map(([k, v]) => {
        const active = activeBuildType === k;
        return (
          <div
            key={k}
            className={`
              flex justify-between text-[12px] px-1.5 py-1.5 rounded
              border-b border-white/[0.03] transition-colors font-inter
              ${active ? "bg-cyan-400/[0.07]" : ""}
            `}
          >
            <span className={active ? "text-cyan-400" : "text-neutral-500"}>
              {active ? "▶ " : ""}{k}
            </span>
            <span className={`font-semibold ${active ? "text-cyan-400" : "text-neutral-400"}`}>
              ₹{v.toLocaleString("en-IN")}
            </span>
          </div>
        );
      })}

      <p className="text-neutral-700 text-[11px] mt-3 leading-relaxed font-inter">
        Source: CPWD 2024, NBO India. Location index via{" "}
        <a
          href="https://ipapi.co"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-neutral-500 transition-colors"
        >
          ipapi.co
        </a>{" "}
        (free, no API key needed).
      </p>

    </div>
  );
}