import { useState } from "react";
import { MdInfo } from "react-icons/md";

/**
 * InfoTip — hover tooltip with an info icon
 * @param {string} text - tooltip content
 */
export default function InfoTip({ text }) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="relative inline-flex items-center cursor-help"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <MdInfo size={14} className="text-neutral-500 ml-1 transition-colors duration-200 hover:text-amber-400" />

      <span
        className={`
          absolute bottom-full left-1/2 -translate-x-1/2 mb-2
          bg-[#1c1c1c] border border-amber-400/20
          text-neutral-300 text-xs px-3 py-1.5
          rounded-lg whitespace-nowrap z-20 leading-snug shadow-lg
          pointer-events-none
          transition-opacity duration-200 ease-in-out
          ${visible ? "opacity-100" : "opacity-0"}
        `}
      >
        {text}
      </span>
    </span>
  );
}