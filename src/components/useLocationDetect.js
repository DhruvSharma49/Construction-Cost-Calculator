import { useState, useEffect } from "react";
import { CITY_INDEX, STATE_FALLBACKS } from "../data/cities";

/**
 * useLocationDetect
 * Detects user city via ipapi.co free API
 * Returns { selectedCity, cityMul, detectedLabel, locStatus, setManualCity }
 *
 * locStatus: "detecting" | "found" | "manual" | "failed"
 */
export const useLocationDetect = (defaultCity = "Faridabad / NCR", defaultMul = 1.40) => {
  const [selectedCity,  setSelectedCity]  = useState(defaultCity);
  const [cityMul,       setCityMul]       = useState(defaultMul);
  const [detectedLabel, setDetectedLabel] = useState("");
  const [locStatus,     setLocStatus]     = useState("detecting");

  useEffect(() => {
    const detect = async () => {
      try {
        const res  = await fetch("https://ipapi.co/json/");
        if (!res.ok) throw new Error("API error");
        const data = await res.json();

        const rawCity  = (data.city   || "").toLowerCase().trim();
        const rawState = (data.region || "").toLowerCase().trim();

        // 1. Exact city match
        if (CITY_INDEX[rawCity]) {
          const m = CITY_INDEX[rawCity];
          setSelectedCity(m.display);
          setCityMul(m.mul);
          setDetectedLabel(`${data.city}, ${data.region}`);
          setLocStatus("found");
          return;
        }

        // 2. State-level fallback
        if (STATE_FALLBACKS[rawState]) {
          const m = STATE_FALLBACKS[rawState];
          setSelectedCity(m.display);
          setCityMul(m.mul);
          setDetectedLabel(`${data.city} → ${m.display} rates`);
          setLocStatus("found");
          return;
        }

        // 3. City detected but not in index
        setDetectedLabel(`${data.city}, ${data.region}`);
        setLocStatus("manual");

      } catch {
        setLocStatus("failed");
      }
    };

    detect();
  }, []);

  /** Call this when user manually picks a city from the dropdown */
  const setManualCity = ({ display, mul }) => {
    setSelectedCity(display);
    setCityMul(mul);
    setLocStatus("manual");
  };

  return { selectedCity, cityMul, detectedLabel, locStatus, setManualCity };
};