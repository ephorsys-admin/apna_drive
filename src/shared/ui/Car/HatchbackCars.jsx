import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VehicleCard from "../../ui/Car/VehicleCard";
import { SlidersHorizontal } from "lucide-react";

const HATCHBACK_CARS = [
  {
    id: 1, name: "Tata Tiago XT Rhythm", tabname: "Tiago-XT-Rhythm",
    image: "/HatchbackCars/tiago.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1399, price24h: 1799, category: "Hatchback",
    features: ["AC", "Power Steering", "Harman Music System", "Bluetooth", "USB Charging", "Dual Airbags", "ABS"],
  },
  {
    id: 2, name: "Maruti Suzuki Swift VXi", tabname: "Swift-VXi",
    image: "/HatchbackCars/swift1.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Power Windows", "Dual Airbags", "ABS"],
  },
  {
    id: 3, name: "Maruti Suzuki Baleno Zeta", tabname: "Baleno-Zeta",
    image: "/HatchbackCars/baleno.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Android Auto / Apple CarPlay", "Bluetooth", "Rear Camera", "Dual Airbags", "ABS"],
  },
  {
    id: 4, name: "Hyundai i20 Asta", tabname: "i20-Asta",
    image: "/HatchbackCars/i20.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Parking Sensors", "Dual Airbags", "ABS"],
  },
  {
    id: 5, name: "Hyundai i10 Nios", tabname: "i10-Nios",
    image: "/HatchbackCars/i10.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "10.25-inch Touchscreen", "Bluetooth", "Wireless Charger", "Rear Camera", "Dual Airbags", "ABS"],
  },
];

const HatchbackCars = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [priceSort, setPriceSort] = useState("none");

  const sorted = [...HATCHBACK_CARS].sort((a, b) => {
    if (priceSort === "low") return a.price24h - b.price24h;
    if (priceSort === "high") return b.price24h - a.price24h;
    return 0;
  });

  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8 pb-5 border-b border-black/10">
          <div>
            <span className="section-eyebrow block mb-2">Hatchback Fleet</span>
            <h2
              className="text-black leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {sorted.length} Hatchbacks <span className="text-drive-gradient">Available</span>
            </h2>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-300 hover:text-black bg-brand-card border border-black/10 hover:border-brand-cyan/40 px-4 py-2.5 rounded-xl transition-all duration-200 shadow-sm"
          >
            <SlidersHorizontal size={14} className="text-brand-cyan" />
            Sort Fleet
          </button>
        </div>

        {/* Sort */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-brand-card border border-black/10 p-5 rounded-2xl shadow-brand-card">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 font-semibold">
                  Sort by Price (24h)
                </p>
                <div className="flex gap-2.5 flex-wrap">
                  {[
                    { val: "none", label: "Default" },
                    { val: "low", label: "Low → High" },
                    { val: "high", label: "High → Low" },
                  ].map(({ val, label }) => (
                    <button
                      key={val}
                      onClick={() => setPriceSort(val)}
                      className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wide border rounded-xl transition-all duration-200 ${
                        priceSort === val
                          ? "bg-drive-gradient text-brand-dark border-transparent shadow-brand-gold-glow"
                          : "text-slate-300 bg-white/5 border-black/10 hover:border-brand-cyan/40 hover:text-black"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((car, i) => (
            <VehicleCard key={car.id} vehicle={car} type="car" index={i} featured={i === 0} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HatchbackCars;

