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
    <div className="bg-ink min-h-screen w-full">
      {/* Sticky tab strip */}
      <div
        className="sticky z-40 bg-ink/95 backdrop-blur-xl border-b border-bone/5"
        style={{ top: "var(--nav-height, 72px)" }}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`flex-shrink-0 px-5 py-4 text-sm font-medium transition-all duration-200 border-b-2 ${
                  active === tab.id
                    ? "text-bone border-gold"
                    : "text-bone/40 border-transparent hover:text-bone/70 hover:border-bone/10"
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
