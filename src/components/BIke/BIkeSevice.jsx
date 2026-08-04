import React, { useState } from "react";
import { motion } from "framer-motion";
import VehicleCard from "../../shared/ui/Car/VehicleCard";
import { SlidersHorizontal } from "lucide-react";

const BIKES = [
  {
    id: 1, name: "Bajaj Pulsar 150", tabname: "Bajaj-Pulsar-150",
    image: "/Bikes/pulsar150.webp", fuel: "Petrol",
    price12h: 699, price24h: 999,
    transmission: "Manual", seater: null,
    features: ["150cc Engine", "Single Cylinder", "Disc Brake"],
  },
  {
    id: 2, name: "Royal Enfield Meteor 350", tabname: "RE-Meteor-350",
    image: "/Bikes/Meteor.webp", fuel: "Petrol",
    price12h: 999, price24h: 1199,
    transmission: "Manual", seater: null,
    features: ["349cc Engine", "Tripper Navigation", "USB Charging"],
  },
  {
    id: 3, name: "Royal Enfield Classic 350", tabname: "RE-Classic-350",
    image: "/Bikes/classic.webp", fuel: "Petrol",
    price12h: 999, price24h: 1199,
    transmission: "Manual", seater: null,
    features: ["349cc Engine", "Twin-channel ABS", "Halogen Lighting"],
  },
  {
    id: 4, name: "TVS Jupiter 125", tabname: "TVS-Jupiter-125",
    image: "/Bikes/jupiter.webp", fuel: "Petrol",
    price12h: 699, price24h: 999,
    transmission: "Automatic", seater: null,
    features: ["125cc Engine", "ISS System", "External Fuel Lid"],
  },
  {
    id: 5, name: "Bajaj Pulsar 220F", tabname: "Bajaj-Pulsar-220F",
    image: "/Bikes/f220.webp", fuel: "Petrol",
    price12h: 899, price24h: 1099,
    transmission: "Manual", seater: null,
    features: ["220cc Engine", "Clip-on Handlebar", "Disc Brakes"],
  },
];

const BikeService = () => {
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = BIKES.filter((bike) => {
    if (typeFilter === "Manual") return bike.transmission === "Manual";
    if (typeFilter === "Automatic") return bike.transmission === "Automatic";
    return true;
  });

  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 pb-5 border-b border-black/10">
          <div>
            <span className="section-eyebrow block mb-2">Two-Wheeler Fleet</span>
            <h2
              className="text-black leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {filtered.length} Bikes <span className="text-drive-gradient">Available</span>
            </h2>
          </div>

          {/* Filters inline */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-brand-cyan" />
            {["All", "Manual", "Automatic"].map((f) => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wide border rounded-xl transition-all duration-200 ${
                  typeFilter === f
                    ? "bg-drive-gradient text-brand-dark border-transparent shadow-brand-gold-glow"
                    : "text-slate-300 bg-white/5 border-black/10 hover:border-brand-cyan/40 hover:text-black"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((bike, i) => (
            <VehicleCard
              key={bike.id}
              vehicle={bike}
              type="bike"
              index={i}
              featured={i === 0}
            />
          ))}
        </div>

        {/* Info strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 bg-brand-card border border-black/10 p-6 rounded-2xl shadow-brand-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-black font-bold text-sm mb-1">
              Valid driving licence required for all two-wheeler rentals.
            </p>
            <p className="text-slate-400 text-xs font-mono font-medium">
              Minimum age: 18 years. Fuel not included. Refundable deposit applicable.
            </p>
          </div>
          <a
            href="https://wa.me/919658041110?text=Hi%2C%20I'd%20like%20to%20rent%20a%20bike."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm py-3 px-6 flex-shrink-0 max-w-fit rounded-xl font-bold shadow-md"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book a Bike
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default BikeService;

