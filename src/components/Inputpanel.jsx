import { FaCalculator } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import InfoTip from "./InfoTip";
import LocationBadge from "./LocationBadge";
import { BUILD_TYPES, FINISH_LEVELS, FLOOR_OPTS, ADD_ONS } from "../data/buildTypes";
import { CITIES_LIST } from "../data/cities";
import { allUnits } from "../utils/areaConverter";

const inputCls = `
  w-full bg-[#0e0e0e] border border-white/10 rounded-xl
  text-white font-inter text-sm px-3.5 py-2.5
  outline-none transition-colors duration-200 focus:border-cyan-400/50
  placeholder-neutral-600
`;

const labelCls = `
  text-neutral-400 text-[11px] font-semibold tracking-widest
  uppercase font-inter flex items-center mb-2
`;

const pillCls = (active) => `
  rounded-xl text-[12px] font-semibold py-2.5 px-2 cursor-pointer
  transition-all text-center leading-tight font-inter border
  ${active
    ? "bg-cyan-400/[0.12] border-cyan-400/50 text-cyan-400"
    : "bg-white/[0.02] border-white/[0.08] text-neutral-500 hover:border-cyan-400/25 hover:text-cyan-400"}
`;

export default function InputPanel({
  area, setArea, areaUnit, setAreaUnit,
  buildType, setBuildType,
  finish, setFinish,
  floorIdx, setFloorIdx,
  selectedCity, cityMul, detectedLabel, locStatus, onCityChange,
  addOns, onToggleAddOn,
  includeGST, setIncludeGST,
  includeArchitect, setIncludeArchitect,
  onCalculate, onReset,
  error,
}) {
  const sf = area && !isNaN(parseFloat(area)) && parseFloat(area) > 0
    ? allUnits(parseFloat(area) * (areaUnit === "sqm" ? 10.764 : areaUnit === "gaj" ? 9 : 1))
    : null;

  return (
    <div className="bg-[#141414] border border-white/[0.07] rounded-2xl shadow-2xl p-8">

      {/* Panel Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-white font-bold text-base flex items-center gap-2 font-inter">
          <FaCalculator className="text-cyan-400" />
          Project Details
        </h2>
        <button
          onClick={onReset}
          className="bg-transparent border border-white/10 text-neutral-500 text-[11px]
            px-3 py-1.5 rounded-lg cursor-pointer tracking-widest font-inter
            hover:border-white/20 hover:text-neutral-400 transition-all duration-200"
        >
          RESET
        </button>
      </div>

      {/* Area Input */}
      <div className="mb-5">
        <label className={labelCls}>
          Construction Area <span className="text-red-500 ml-1">*</span>
          <InfoTip text="Total built-up area across all floors combined" />
        </label>
        <div className="flex gap-2">
          <input
            className={inputCls + " flex-[3]"}
            type="number"
            min="1"
            placeholder="e.g. 1200"
            value={area}
            onChange={e => setArea(e.target.value)}
          />
          <select
            className={inputCls + " flex-[1] min-w-0"}
            value={areaUnit}
            onChange={e => setAreaUnit(e.target.value)}
          >
            <option value="sqft">sqft</option>
            <option value="sqm">sq.m</option>
            <option value="gaj">Gaj</option>
          </select>
        </div>
        {sf && (
          <div className="flex gap-4 mt-1.5 text-neutral-500 text-[11px] font-inter">
            <span>= {sf.sqft} sqft</span>
            <span>/ {sf.sqm} sq.m</span>
            <span>/ {sf.gaj} Gaj</span>
          </div>
        )}
        {error && (
          <p className="text-red-400 text-[12px] mt-1.5 font-inter">{error}</p>
        )}
      </div>

      {/* Construction Type */}
      <div className="mb-5">
        <label className={labelCls}>
          Construction Type
          <InfoTip text="Based on CPWD Schedule of Rates 2024" />
        </label>
        <select
          className={inputCls}
          value={buildType}
          onChange={e => setBuildType(e.target.value)}
        >
          {Object.entries(BUILD_TYPES).map(([k, v]) => (
            <option key={k} value={k}>
              {k} — ₹{v.toLocaleString("en-IN")}/sqft
            </option>
          ))}
        </select>
      </div>

      {/* Finish Level */}
      <div className="mb-5">
        <label className={labelCls}>Finish Level</label>
        <div className="grid grid-cols-4 gap-2">
          {Object.entries(FINISH_LEVELS).map(([f, { mul }]) => (
            <button
              key={f}
              onClick={() => setFinish(f)}
              className={pillCls(finish === f)}
            >
              {f}
              <div className="text-[9px] opacity-60 mt-0.5">×{mul}</div>
            </button>
          ))}
        </div>
        <p className="text-neutral-500 text-[11px] mt-1.5 italic font-inter">
          {FINISH_LEVELS[finish].desc}
        </p>
      </div>

      {/* Floors */}
      <div className="mb-5">
        <label className={labelCls}>
          Floors / Height
          <InfoTip text="Higher floors = more structural steel, RCC, and labour cost" />
        </label>
        <div className="grid grid-cols-3 gap-2">
          {FLOOR_OPTS.map((f, i) => (
            <button
              key={i}
              onClick={() => setFloorIdx(i)}
              className={pillCls(floorIdx === i)}
            >
              {f.label}
              {f.sur > 0 && (
                <div className="text-[9px] opacity-60 mt-0.5">
                  +{(f.sur * 100).toFixed(0)}%
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* City / Location */}
      <div className="mb-5">
        <label className={labelCls}>
          <MdLocationOn className="text-cyan-400 mr-1" size={13} />
          Project City
          <InfoTip text="Auto-detected from your IP. Change if project is in a different city." />
        </label>
        <div className="mb-2">
          <LocationBadge status={locStatus} detectedLabel={detectedLabel} />
        </div>
        <select
          className={inputCls}
          value={selectedCity}
          onChange={e => onCityChange(e.target.value)}
        >
          {CITIES_LIST.map(c => (
            <option key={c.display} value={c.display}>
              {c.display}  (×{c.mul.toFixed(2)})
            </option>
          ))}
        </select>
      </div>

      {/* Add-ons */}
      <div className="mb-6">
        <label className={labelCls}>Optional Add-ons</label>
        <div className="grid grid-cols-2 gap-2">
          {ADD_ONS.map(a => (
            <label
              key={a.key}
              className={`flex items-start gap-2.5 p-3 rounded-xl cursor-pointer transition-all border
                ${addOns[a.key]
                  ? "border-cyan-400/40 bg-cyan-400/[0.07]"
                  : "border-white/[0.06] bg-white/[0.01] hover:border-white/[0.12]"}`}
            >
              <input
                type="checkbox"
                checked={addOns[a.key]}
                onChange={() => onToggleAddOn(a.key)}
                className="mt-0.5 flex-shrink-0 accent-cyan-400"
              />
              <div>
                <div className="text-white text-[12px] font-semibold font-inter">{a.label}</div>
                <div className="text-neutral-500 text-[11px] mt-0.5 font-inter">{a.note}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* GST / Architect */}
      <div className="flex gap-5 mb-6 flex-wrap">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={includeArchitect}
            onChange={e => setIncludeArchitect(e.target.checked)}
            className="accent-cyan-400"
          />
          <span className="text-neutral-500 text-[12px] font-inter">Architect Fees (6%)</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={includeGST}
            onChange={e => setIncludeGST(e.target.checked)}
            className="accent-cyan-400"
          />
          <span className="text-neutral-500 text-[12px] font-inter">GST (5%)</span>
        </label>
      </div>

      {/* Calculate Button */}
      <button
        onClick={onCalculate}
        className="
          w-full bg-gradient-to-r from-cyan-400 to-indigo-500
          text-[#111] py-4 rounded-xl font-extrabold text-[14px]
          cursor-pointer tracking-widest uppercase font-inter
          flex items-center justify-center gap-2
          hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0
          transition-all duration-150 shadow-lg shadow-cyan-900/20
        "
      >
        <FaCalculator /> Calculate Construction Cost
      </button>
    </div>
  );
}