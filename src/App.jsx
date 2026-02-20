import Calculator from "./Pages/Calculator";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white">

      {/* ── Sticky Header ── */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0e0e0e]/95 backdrop-blur-md shadow-md">
        <div className="max-w-[1240px] mx-auto px-6 h-[70px] flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-md bg-gradient-to-br from-cyan-400 to-blue-500
              flex items-center justify-center text-lg shadow-md">
              🏗
            </span>
            <span className="font-inter font-bold text-[16px] text-white tracking-wide">
              <span className="text-cyan-400">Cost</span> Estimator
            </span>
          </div>

          {/* Tagline / Nav */}
          <div className="hidden sm:flex items-center gap-4">
            <span className="font-inter text-[11px] text-neutral-500 tracking-widest">
              CPWD 2024 RATES · FREE ESTIMATOR
            </span>
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="pt-10 pb-16">
        <Calculator />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8 px-6 bg-[#0e0e0e]">
        <div className="max-w-[1240px] mx-auto text-center space-y-2">
          <p className="font-inter text-[12px] text-neutral-500">
            Rates sourced from CPWD Schedule of Rates 2024 & NBO India.
          </p>
          <p className="font-inter text-[12px] text-neutral-500">
            Location detection via{" "}
            <a
              href="https://ipapi.co"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 underline hover:text-cyan-300 transition-colors"
            >
              ipapi.co
            </a>
            . Estimates are indicative — consult a structural engineer for accurate quotes.
          </p>
          <div className="mt-2 text-[11px] text-neutral-600">
            © {new Date().getFullYear()} CostEstimator India. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}