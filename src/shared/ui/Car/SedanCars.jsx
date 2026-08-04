import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import VehicleCard from "../../ui/Car/VehicleCard";
import { SlidersHorizontal } from "lucide-react";

const SEDAN_CARS = [
  {
    id: 1, name: "Maruti Suzuki Swift Dzire", tabname: "Swift-Dzire",
    image: "/SedanCars/dzire.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Camera", "Dual Airbags", "ABS"],
  },
  {
    id: 2, name: "Maruti Suzuki Ciaz Delta", tabname: "Ciaz-Delta",
    image: "/SedanCars/ciaz.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1799, price24h: 2399, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Camera", "Dual Airbags", "ABS"],
  },
  {
    id: 3, name: "Tata Nexon", tabname: "Tata-Nexon",
    image: "/SedanCars/Nexon.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  {
    id: 4, name: "Hyundai Exter", tabname: "Hyundai-Exter",
    image: "/SedanCars/exter.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  {
    id: 5, name: "Kia Carens Clavis", tabname: "Carens-Clavis",
    image: "/SedanCars/clavis.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 2499, price24h: 2999, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
];

const FUEL_FILTERS = ["All", "Petrol", "Diesel"];
const SEAT_FILTERS = ["All", "5 Seater", "7 Seater"];

const SedanCars = () => {
  const location = useLocation();
  const [fuelFilter, setFuelFilter] = useState("All");
  const [seatFilter, setSeatFilter] = useState(
    location.state?.seatingType === "7" ? "7 Seater" : "All"
  );
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (location.state?.seatingType) {
      setSeatFilter(location.state.seatingType === "7" ? "7 Seater" : "All");
    }
  }, [location.state]);

  const filtered = SEDAN_CARS.filter((car) => {
    const fuelOk = fuelFilter === "All" || car.fuel === fuelFilter;
    const seatOk = seatFilter === "All" || car.seater.includes(seatFilter.replace(" Seater", ""));
    return fuelOk && seatOk;
  });

  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8 pb-5 border-b border-white/10">
          <div>
            <span className="section-eyebrow block mb-2">Sedan Fleet</span>
            <h2
              className="text-white leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {filtered.length} Sedans <span className="text-drive-gradient">Available</span>
            </h2>
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-brand-card border border-white/10 hover:border-brand-cyan/40 px-4 py-2.5 rounded-xl transition-all duration-200 shadow-sm"
          >
            <SlidersHorizontal size={14} className="text-brand-cyan" />
            Filter Fleet
          </button>
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-brand-card border border-white/10 p-6 rounded-2xl shadow-brand-card grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Fuel */}
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 font-semibold">
                    Fuel Type
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {FUEL_FILTERS.map((f) => (
                      <button
                        key={f}
                        onClick={() => setFuelFilter(f)}
                        className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wide border rounded-xl transition-all duration-200 ${
                          fuelFilter === f
                            ? "bg-drive-gradient text-brand-dark border-transparent shadow-brand-gold-glow"
                            : "text-slate-300 bg-white/5 border-white/10 hover:border-brand-cyan/40 hover:text-white"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating */}
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 font-semibold">
                    Seating Capacity
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {SEAT_FILTERS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSeatFilter(s)}
                        className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wide border rounded-xl transition-all duration-200 ${
                          seatFilter === s
                            ? "bg-wheel-gradient text-white border-transparent shadow-brand-glow"
                            : "text-slate-300 bg-white/5 border-white/10 hover:border-brand-cyan/40 hover:text-white"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-mono">
            No vehicles match the selected filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car, i) => (
              <div key={car.id} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <VehicleCard vehicle={car} type="car" index={i} featured={i === 0} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SedanCars;

