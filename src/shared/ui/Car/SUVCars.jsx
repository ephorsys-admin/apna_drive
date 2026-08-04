import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import VehicleCard from "../../ui/Car/VehicleCard";
import { SlidersHorizontal } from "lucide-react";

const SUV_CARS = [
  {
    id: 1, name: "Mahindra XUV 500", tabname: "Mahindra-XUV-500",
    image: "/SUVCars/XUV.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Diesel", price12h: 2999, price24h: 3599, category: "suv",
    features: ["AWD", "Sunroof", "Leather Seats", "Navigation System"],
  },
  {
    id: 2, name: "Mahindra Thar", tabname: "Mahindra-Thar",
    image: "/SUVCars/thar.webp", seater: "4 Seater Car", transmission: "Manual (RWD)",
    fuel: "Petrol", price12h: 3199, price24h: 3599, category: "suv",
    features: ["4x4 Mode", "Off-road Tyres", "Removable Roof", "Hill Assist"],
  },
  {
    id: 3, name: "Mahindra Scorpio N", tabname: "Mahindra-Scorpio-N",
    image: "/SUVCars/N.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Diesel", price12h: 3499, price24h: 3999, category: "suv",
    features: ["4WD", "Sunroof", "Advanced Driver Assist", "Power Steering"],
  },
  {
    id: 4, name: "Maruti Suzuki Brezza", tabname: "Maruti-Suzuki-Brezza",
    image: "/SUVCars/brezza.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "suv",
    features: ["Touchscreen", "ABS", "Airbags", "Rear Camera", "Cruise Control"],
  },
  {
    id: 5, name: "Hyundai Venue", tabname: "Hyundai-Venue",
    image: "/SUVCars/venue.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  {
    id: 6, name: "Maruti Suzuki Fronx", tabname: "Maruti-Suzuki-Fronx",
    image: "/SUVCars/fronx.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1799, price24h: 2399, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
];

const FUEL_FILTERS = ["All", "Petrol", "Diesel"];
const SEAT_FILTERS = ["All", "5 Seater", "7 Seater"];

const SUVCars = () => {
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

  const filtered = SUV_CARS.filter((car) => {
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
            <span className="section-eyebrow block mb-2">SUV Fleet</span>
            <h2
              className="text-white leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {filtered.length} SUVs <span className="text-drive-gradient">Available</span>
            </h2>
          </div>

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
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 font-semibold">Fuel Type</p>
                  <div className="flex gap-2 flex-wrap">
                    {FUEL_FILTERS.map((f) => (
                      <button key={f} onClick={() => setFuelFilter(f)}
                        className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wide border rounded-xl transition-all duration-200 ${
                          fuelFilter === f ? "bg-drive-gradient text-brand-dark border-transparent shadow-brand-gold-glow" : "text-slate-300 bg-white/5 border-white/10 hover:border-brand-cyan/40 hover:text-white"
                        }`}
                      >{f}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 font-semibold">Seating Capacity</p>
                  <div className="flex gap-2 flex-wrap">
                    {SEAT_FILTERS.map((s) => (
                      <button key={s} onClick={() => setSeatFilter(s)}
                        className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wide border rounded-xl transition-all duration-200 ${
                          seatFilter === s ? "bg-wheel-gradient text-white border-transparent shadow-brand-glow" : "text-slate-300 bg-white/5 border-white/10 hover:border-brand-cyan/40 hover:text-white"
                        }`}
                      >{s}</button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-mono">No vehicles match selected filters.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car, i) => (
              <VehicleCard key={car.id} vehicle={car} type="car" index={i} featured={i === 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SUVCars;

