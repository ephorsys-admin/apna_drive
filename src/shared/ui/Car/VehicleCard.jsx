import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, Settings, Fuel, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* WhatsApp SVG Icon */
const WhatsAppIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/**
 * VehicleCard — Shared component for Cars and Bikes
 *
 * Props:
 *  - vehicle: { id, name, tabname, image, seater, transmission, fuel, price12h, price24h, features, category }
 *  - type: 'car' | 'bike'
 *  - featured: boolean — when true renders larger (col-span-2) variant
 *  - index: number — for skeleton loading priority
 */
const VehicleCard = ({
  vehicle,
  type = "car",
  featured = false,
  index = 0,
  priceMode: externalMode,
  onPriceModeChange,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [localMode, setLocalMode] = useState("24h");
  const navigate = useNavigate();

  const mode = externalMode || localMode;
  const setMode = onPriceModeChange || setLocalMode;

  const price = mode === "12h" ? vehicle.price12h : vehicle.price24h;
  const phoneNumber = "919827474611";

  const handleWhatsApp = (e) => {
    e.stopPropagation();
    const vehicleType = type === "bike" ? "bike" : "car";
    const specLines = [
      vehicle.transmission && `- Transmission: ${vehicle.transmission}`,
      vehicle.fuel && `- Fuel: ${vehicle.fuel}`,
      vehicle.seater && `- Seating: ${vehicle.seater}`,
    ]
      .filter(Boolean)
      .join("\n");

    const message = `Hi! I'd like to rent the following ${vehicleType}:

*${vehicle.name}*
${specLines}
- Duration: ${mode}
- Price: ₹${price}/${mode}

Please confirm availability. Thank you!`;

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const handleCardClick = () => {
    if (type === "car" && vehicle.tabname) {
      navigate(`/cars/${vehicle.tabname}`, { state: { ...vehicle, selectedMode: mode } });
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className="vehicle-card h-full flex flex-col group cursor-pointer bg-brand-card border border-black/10 rounded-2xl shadow-brand-card hover:border-brand-cyan/40 hover:shadow-brand-glow transition-all duration-300"
      onClick={handleCardClick}
      role={type === "car" ? "link" : undefined}
      tabIndex={type === "car" ? 0 : undefined}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
      aria-label={`${vehicle.name} — ₹${price}/${mode}`}
    >
      {/* ── IMAGE ── */}
      <div
        className="vehicle-card-image rounded-t-2xl relative overflow-hidden"
        style={{ height: featured ? "280px" : "200px" }}
      >
        {/* Skeleton */}
        {!loaded && (
          <div className="absolute inset-0 skeleton" />
        )}

        <img
          src={vehicle.image}
          alt={vehicle.name}
          loading={index < 2 ? "eager" : "lazy"}
          fetchPriority={index < 2 ? "high" : "auto"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.4s ease" }}
        />

        {/* Seater badge */}
        {vehicle.seater && (
          <span className="absolute top-3 left-3 bg-white/85 backdrop-blur-md text-slate-700 text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-lg border border-black/10 shadow-sm z-10">
            <Users size={11} className="inline mr-1 mb-px text-brand-cyan" />
            {vehicle.seater}
          </span>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/20 transition-colors duration-500" />
      </div>

      {/* ── CONTENT ── */}
      <div className="flex flex-col flex-1 p-5">
        {/* Name & Toggle Wrapper */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
          <h3
            className="text-black font-bold text-lg leading-tight group-hover:text-brand-gold transition-colors duration-200 flex-1"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {vehicle.name}
          </h3>

          {/* Price mode toggle */}
          <div className="flex gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setMode("12h")}
              className={`px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-200 rounded-lg border ${
                mode === "12h"
                  ? "bg-drive-gradient text-white border-transparent shadow-brand-gold-glow"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-brand-cyan/40 hover:text-black"
              }`}
            >
              12h
            </button>
            <button
              onClick={() => setMode("24h")}
              className={`px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-200 rounded-lg border ${
                mode === "24h"
                  ? "bg-drive-gradient text-white border-transparent shadow-brand-gold-glow"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-brand-cyan/40 hover:text-black"
              }`}
            >
              24h
            </button>
          </div>
        </div>

        {/* Specs row */}
        <div className="flex items-center gap-3 mb-3">
          {vehicle.transmission && (
            <span className="flex items-center gap-1 text-xs text-slate-400 font-mono font-medium">
              <Settings size={12} className="text-brand-cyan" />
              {vehicle.transmission}
            </span>
          )}
          {vehicle.fuel && (
            <span className="flex items-center gap-1 text-xs text-slate-400 font-mono font-medium">
              <Fuel size={12} className="text-brand-lime" />
              {vehicle.fuel}
            </span>
          )}
        </div>

        {/* Features (show first 3 only) */}
        {vehicle.features && vehicle.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {vehicle.features.slice(0, 3).map((f, i) => (
              <span
                key={i}
                className="text-[10px] text-slate-300 bg-white/5 border border-black/10 px-2.5 py-0.5 rounded-md font-mono"
              >
                {f}
              </span>
            ))}
            {vehicle.features.length > 3 && (
              <span className="text-[10px] text-slate-400 px-1 font-mono">
                +{vehicle.features.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Price + CTA */}
        <div className="mt-auto pt-4 border-t border-black/10">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest block font-medium">
                Rental Price
              </span>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-2xl font-bold font-display text-drive-gradient"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  ₹{price?.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-slate-400 font-mono font-medium">/{mode}</span>
              </div>
            </div>

            {type === "car" && (
              <button
                className="w-9 h-9 rounded-xl border border-black/10 bg-white/5 flex items-center justify-center group-hover:border-brand-cyan group-hover:bg-brand-cyan/10 transition-all duration-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick();
                }}
                aria-label="View details"
              >
                <ArrowUpRight size={15} className="text-slate-400 group-hover:text-brand-cyan transition-colors" />
              </button>
            )}
          </div>

          {/* WhatsApp CTA */}
          <motion.button
            onClick={handleWhatsApp}
            whileTap={{ scale: 0.98 }}
            className="btn-whatsapp text-sm py-3 rounded-xl shadow-md font-bold"
            aria-label={`Rent ${vehicle.name} on WhatsApp`}
          >
           
            <span>Book Now</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default VehicleCard;

