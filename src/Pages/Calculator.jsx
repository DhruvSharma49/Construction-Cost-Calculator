import { useState } from "react";
import InputPanel from "../components/Inputpanel";
import ResultPanel from "../components/ResultPanel";
import RateReferenceCard from "../components/RateReferenceCard";
import { useLocationDetect } from "../components/useLocationDetect";
import { runCalculation } from "../utils/calculator";
import { BUILD_TYPES, ADD_ONS } from "../data/buildTypes";
import { CITIES_LIST } from "../data/cities";

export default function Calculator() {
  const [area, setArea] = useState("");
  const [areaUnit, setAreaUnit] = useState("sqft");
  const [buildType, setBuildType] = useState(Object.keys(BUILD_TYPES)[0]);
  const [finish, setFinish] = useState("Standard");
  const [floorIdx, setFloorIdx] = useState(0);
  const [addOns, setAddOns] = useState(
    Object.fromEntries(ADD_ONS.map(a => [a.key, false]))
  );
  const [includeGST, setIncludeGST] = useState(true);
  const [includeArchitect, setIncludeArchitect] = useState(true);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const {
    selectedCity, cityMul,
    detectedLabel, locStatus,
    setManualCity,
  } = useLocationDetect();

  const handleAreaChange = val => { setArea(val); setResult(null); setError(""); };
  const handleUnitChange = unit => { setAreaUnit(unit); setResult(null); };
  const handleCityChange = displayName => {
    const found = CITIES_LIST.find(c => c.display === displayName);
    if (found) { setManualCity(found); setResult(null); }
  };
  const handleToggleAddOn = key => { setAddOns(prev => ({ ...prev, [key]: !prev[key] })); setResult(null); };

  const handleCalculate = () => {
    const outcome = runCalculation({ area, areaUnit, buildType, finish, floorIdx, cityMul, addOns, includeGST, includeArchitect });
    if (outcome.error) { setError(outcome.error); setResult(null); } 
    else { setError(""); setResult(outcome); }
  };

  const handleReset = () => {
    setArea(""); setAreaUnit("sqft"); setBuildType(Object.keys(BUILD_TYPES)[0]);
    setFinish("Standard"); setFloorIdx(0);
    setAddOns(Object.fromEntries(ADD_ONS.map(a => [a.key, false])));
    setIncludeGST(true); setIncludeArchitect(true); setResult(null); setError("");
  };

  return (
    <section
      className="py-20 px-6"
      style={{
        backgroundImage: `
          linear-gradient(rgba(14, 165, 233,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(14, 165, 233,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-[1240px] mx-auto">

        {/* Hero */}
        <span className="text-cyan-400 text-[11px] font-bold tracking-[0.22em] uppercase block mb-2 font-inter">
          Real Cost Estimator
        </span>
        <h1 className="font-bebas leading-none mb-2" style={{ fontSize: "clamp(48px,7vw,88px)" }}>
          <span className="text-cyan-400">CONSTRUCTION</span>
          <br />
          <span className="text-white">COST </span>
          <span className="text-cyan-400">CALCULATOR</span>
        </h1>
        <p className="text-neutral-400 text-sm mb-8 max-w-lg leading-relaxed font-inter">
          Real 2024 CPWD rates — no dummy numbers. Enter project details and
          get an instant estimate with full cost breakdown.
        </p>
        <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full mb-10" />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">

          {/* Left — Input Panel */}
          <InputPanel
            area={area} setArea={handleAreaChange}
            areaUnit={areaUnit} setAreaUnit={handleUnitChange}
            buildType={buildType} setBuildType={v => { setBuildType(v); setResult(null); }}
            finish={finish} setFinish={v => { setFinish(v); setResult(null); }}
            floorIdx={floorIdx} setFloorIdx={v => { setFloorIdx(v); setResult(null); }}
            selectedCity={selectedCity}
            cityMul={cityMul}
            detectedLabel={detectedLabel}
            locStatus={locStatus}
            onCityChange={handleCityChange}
            addOns={addOns}
            onToggleAddOn={handleToggleAddOn}
            includeGST={includeGST}
            setIncludeGST={v => { setIncludeGST(v); setResult(null); }}
            includeArchitect={includeArchitect}
            setIncludeArchitect={v => { setIncludeArchitect(v); setResult(null); }}
            onCalculate={handleCalculate}
            onReset={handleReset}
            error={error}
          />

          {/* Right — Results */}
          <div className="flex flex-col gap-5">
            <ResultPanel
              result={result}
              buildType={buildType}
              finish={finish}
              floorIdx={floorIdx}
              selectedCity={selectedCity}
              cityMul={cityMul}
            />
            <RateReferenceCard activeBuildType={buildType} />
          </div>

        </div>
      </div>
    </section>
  );
}