import React, { useEffect, useState } from "react";
import SedanCars from "../../shared/ui/Car/SedanCars";
import SUVCars from "../../shared/ui/Car/SUVCars";
import HatchbackCars from "../../shared/ui/Car/HatchbackCars";
import { useLocation } from "react-router-dom";

const TABS = [
  { id: "sedan", label: "Sedans" },
  { id: "hatchback", label: "Hatchbacks" },
  { id: "suv", label: "SUVs" },
];

const CarServices = () => {
  const location = useLocation();
  const defaultTab = location.state?.activeTab || "sedan";
  const [active, setActive] = useState(defaultTab);

  useEffect(() => {
    if (location.state?.activeTab) {
      setActive(location.state.activeTab);
    }
  }, [location.state]);

  return (
    <div className="bg-brand-dark min-h-screen w-full">
      {/* Sticky tab strip */}
      <div
        className="sticky z-40 bg-brand-dark/95 backdrop-blur-xl border-b border-black/10"
        style={{ top: "var(--nav-height, 72px)" }}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-3 sm:flex sm:items-center gap-2 w-full">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`px-2 sm:px-6 py-4 text-center text-sm font-bold transition-all duration-200 border-b-2 sm:flex-shrink-0 ${
                  active === tab.id
                    ? "text-black border-brand-gold text-drive-gradient"
                    : "text-slate-400 border-transparent hover:text-slate-200 hover:border-black/20"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        {active === "sedan" && <SedanCars />}
        {active === "hatchback" && <HatchbackCars />}
        {active === "suv" && <SUVCars />}
      </div>
    </div>
  );
};

export default CarServices;




