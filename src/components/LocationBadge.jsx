import { FaCheckCircle } from "react-icons/fa";
import { MdMyLocation } from "react-icons/md";

/**
 * LocationBadge — shows current geolocation detection status
 * @param {"detecting"|"found"|"manual"|"failed"} status
 * @param {string} detectedLabel - human-readable city/region string
 */
export default function LocationBadge({ status, detectedLabel }) {
  if (status === "detecting") {
    return (
      <span className="flex items-center gap-1.5 text-[11px] text-neutral-400 font-inter">
        <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-pulse" />
        Detecting your location via IP…
      </span>
    );
  }

  if (status === "found") {
    return (
      <span className="flex items-center gap-1.5 text-[11px] text-cyan-400 font-inter">
        <FaCheckCircle size={10} className="text-cyan-400" />
        Auto-detected:&nbsp;
        <strong className="text-indigo-300">{detectedLabel}</strong>
      </span>
    );
  }

  if (status === "manual") {
    return (
      <span className="flex items-center gap-1.5 text-[11px] text-indigo-400 font-inter">
        <MdMyLocation size={12} className="text-indigo-400" />
        {detectedLabel
          ? `${detectedLabel} — select closest city`
          : "Select your city manually"}
      </span>
    );
  }

  // "failed"
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-red-400 font-inter">
      <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
      Location unavailable — please select manually
    </span>
  );
}