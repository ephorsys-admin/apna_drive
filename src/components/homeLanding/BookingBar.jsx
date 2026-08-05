import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Car, Bike, MapPin, ChevronDown, Users, Check, Grid } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LOCATIONS = [
  "KIIT University",
  "Patia",
  "Infocity",
  "Chandrasekharpur",
  "Bhubaneswar Airport",
  "Bhubaneswar Railway Station",
];

const VEHICLE_CATEGORIES = [
  { id: "all", label: "All", type: "all" },
  { id: "sedan", label: "Sedan", type: "car" },
  { id: "hatchback", label: "Hatchback", type: "car" },
  { id: "suv", label: "SUV", type: "car" },
  { id: "bike", label: "Bike / Scooter", type: "bike" },
];

/* ─── Fleet catalog — swap in real inventory/pricing whenever ready ─── */
const FLEET = [
  { id: "swift", name: "Maruti Swift", category: "hatchback", seats: 5, price12: 799, price24: 1199 },
  { id: "baleno", name: "Maruti Baleno", category: "hatchback", seats: 5, price12: 849, price24: 1299 },
  { id: "dzire", name: "Swift Dzire", category: "sedan", seats: 5, price12: 999, price24: 1499 },
  { id: "verna", name: "Hyundai Verna", category: "sedan", seats: 5, price12: 1199, price24: 1799 },
  { id: "creta", name: "Hyundai Creta", category: "suv", seats: 5, price12: 1499, price24: 2199 },
  { id: "venue", name: "Hyundai Venue", category: "suv", seats: 5, price12: 1349, price24: 1999 },
  { id: "ertiga", name: "Maruti Ertiga", category: "suv", seats: 7, price12: 1699, price24: 2499 },
  { id: "innova", name: "Toyota Innova", category: "suv", seats: 7, price12: 1999, price24: 2999 },
  { id: "activa", name: "Honda Activa", category: "bike", seats: 2, price12: 199, price24: 299 },
  { id: "pulsar", name: "Bajaj Pulsar", category: "bike", seats: 2, price12: 249, price24: 349 },
];

const BookingBar = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("sedan");
  const [seaterFilter, setSeaterFilter] = useState("all"); // "all" | 5 | 7 — only meaningful for SUV
  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("24h");
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedCarId, setSelectedCarId] = useState(null);

  const activeCategory = VEHICLE_CATEGORIES.find((c) => c.id === category);

  /* Cars matching the current category (+ seater filter, when SUV) */
  const filteredCars = useMemo(() => {
    return FLEET.filter((car) => {
      if (category !== "all" && car.category !== category) return false;
      if (category === "suv" && seaterFilter !== "all") {
        return car.seats === seaterFilter;
      }
      return true;
    });
  }, [category, seaterFilter]);

  /* Keep selection valid whenever the filtered list changes */
  useEffect(() => {
    if (!filteredCars.find((c) => c.id === selectedCarId)) {
      setSelectedCarId(filteredCars[0]?.id ?? null);
    }
  }, [filteredCars, selectedCarId]);

  const selectedCar = filteredCars.find((c) => c.id === selectedCarId) || filteredCars[0];
  const priceKey = duration === "12h" ? "price12" : "price24";
  const durationLabel = duration === "12h" ? "12 Hours" : "24 Hours";

  const handleCategoryChange = (id) => {
    setCategory(id);
    setSeaterFilter("all");
  };

  const handleSearch = () => {
    if (activeCategory?.type === "bike") {
      navigate("/bike");
    } else {
      const tab = category === "all" ? "sedan" : category;
      navigate("/cars", { state: { activeTab: tab } });
    }
  };

  const handleWA = () => {
    if (!selectedCar) {
      handleSearch();
      return;
    }
    const price = selectedCar[priceKey];
    const seatsLine = selectedCar.category !== "bike" ? ` (${selectedCar.seats}-Seater)` : "";
    const msg =
      `Hi! I'd like to book the *${selectedCar.name}*${seatsLine}.\n` +
      `Pickup: ${location || "KIIT area"}\n` +
      `Duration: ${durationLabel}\n` +
      `Price: ₹${price}\n\n` +
      `Please confirm availability.`;
    window.open(
      `https://wa.me/9827474611?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <section
      className="bg-brand-dark border-y border-black/10 py-6 sm:py-10 relative overflow-hidden"
      aria-label="Quick vehicle search"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="mb-4 sm:mb-6">
          <span className="section-eyebrow block mb-1.5 sm:mb-2 text-[10px] sm:text-xs">◈ Quick Reserve</span>
          <h2
            className="text-black leading-none font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(1.4rem, 5vw, 2.8rem)",
              letterSpacing: "0.01em",
            }}
          >
            Find Your <span className="text-drive-gradient">Ideal Vehicle</span>
          </h2>
        </div>

        {/* Booking strip */}
        <div className="bg-brand-card/90 border border-black/10 rounded-xl sm:rounded-2xl p-3.5 sm:p-7 shadow-brand-card backdrop-blur-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] gap-3 sm:gap-4 items-end">
            {/* Category */}
            <div>
              <label className="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 sm:mb-2 font-semibold">
                Vehicle Type
              </label>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {VEHICLE_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleCategoryChange(c.id)}
                    className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wide rounded-lg sm:rounded-xl border transition-all duration-200 ${
                      category === c.id
                        ? "bg-drive-gradient text-brand-dark border-transparent shadow-brand-gold-glow font-bold"
                        : "text-slate-300 bg-white/5 border-black/10 hover:border-brand-cyan/40 hover:text-black"
                    }`}
                  >
                    {c.type === "all" ? (
                      <Grid size={11} />
                    ) : c.type === "bike" ? (
                      <Bike size={11} />
                    ) : (
                      <Car size={11} />
                    )}
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Seater filter — only meaningful for SUV, where both exist */}
              {category === "suv" && (
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2 sm:mt-3">
                  {[
                    { id: "all", label: "All Seats" },
                    { id: 5, label: "5-Seater" },
                    { id: 7, label: "7-Seater" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSeaterFilter(s.id)}
                      className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wide rounded-md sm:rounded-lg border transition-all duration-200 ${
                        seaterFilter === s.id
                          ? "bg-brand-cyan/20 text-brand-cyan border-brand-cyan/50 font-bold"
                          : "text-slate-400 bg-white/5 border-black/10 hover:border-brand-cyan/30"
                      }`}
                    >
                      <Users size={10} />
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pickup location */}
            <div className="relative">
              <label className="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 sm:mb-2 font-semibold">
                Pickup Location
              </label>
              <button
                type="button"
                onClick={() => setLocationOpen(!locationOpen)}
                className="w-full flex items-center justify-between bg-brand-dark/90 border border-black/10 hover:border-brand-cyan/40 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm text-left transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <MapPin size={13} className="text-brand-cyan shrink-0" />
                  <span className={`truncate ${location ? "text-black font-medium" : "text-slate-400"}`}>
                    {location || "Select area near KIIT…"}
                  </span>
                </span>
                <ChevronDown size={13} className="text-slate-400 shrink-0" />
              </button>
              {locationOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 z-30 bg-brand-card border border-black/10 rounded-lg sm:rounded-xl shadow-2xl overflow-hidden py-1 max-h-[240px] overflow-y-auto">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => { setLocation(loc); setLocationOpen(false); }}
                      className={`w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm hover:bg-white/10 transition-colors ${
                        location === loc ? "text-brand-gold font-bold bg-white/5" : "text-slate-300"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Duration */}
            <div>
              <label className="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-1.5 sm:mb-2 font-semibold">
                Duration
              </label>
              <div className="flex gap-1.5">
                {["12h", "24h"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`px-3 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-xs font-mono uppercase tracking-wide rounded-lg sm:rounded-xl border transition-all duration-200 ${
                      duration === d
                        ? "bg-wheel-gradient text-black border-transparent font-bold shadow-brand-glow"
                        : "text-slate-300 bg-white/5 border-black/10 hover:border-brand-cyan/40 hover:text-black"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Live fleet + pricing for the selected type ─── */}
          <div className="mt-4 sm:mt-6 pt-3.5 sm:pt-5 border-t border-black/10">
            <label className="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-2 sm:mb-3 font-semibold">
              {filteredCars.length} {category === "all" ? "vehicle" : activeCategory?.label} option{filteredCars.length !== 1 ? "s" : ""} available
            </label>

            {filteredCars.length === 0 ? (
              <p className="text-slate-400 text-xs sm:text-sm">No vehicles in this category right now — try another type.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                <AnimatePresence mode="popLayout">
                  {filteredCars.map((car) => {
                    const isSelected = selectedCar?.id === car.id;
                    return (
                      <motion.button
                        key={car.id}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCarId(car.id)}
                        className={`relative text-left rounded-lg sm:rounded-xl border p-2.5 sm:p-4 transition-all duration-200 ${
                          isSelected
                            ? "border-brand-gold bg-white/10 shadow-brand-gold-glow"
                            : "border-black/10 bg-white/5 hover:border-brand-cyan/40"
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-brand-gold text-brand-dark rounded-full p-0.5">
                            <Check size={11} strokeWidth={3} />
                          </span>
                        )}
                        <span className="block text-black font-bold text-xs sm:text-sm mb-0.5 sm:mb-1 pr-4">{car.name}</span>
                        {car.category !== "bike" && (
                          <span className="flex items-center gap-1 text-slate-400 text-[9px] sm:text-[11px] font-mono uppercase tracking-wide mb-1.5 sm:mb-2">
                            <Users size={10} /> {car.seats}-Seater
                          </span>
                        )}
                        <span className="block text-drive-gradient font-bold text-sm sm:text-lg leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                          ₹{car[priceKey]}
                        </span>
                        <span className="block text-slate-400 text-[9px] sm:text-[10px] font-mono uppercase tracking-wide mt-0.5">
                          / {durationLabel}
                        </span>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* ─── Actions ─── */}
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 mt-4 sm:mt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSearch}
              className="btn-primary text-xs sm:text-sm py-2.5 sm:py-3 px-5 sm:px-6 whitespace-nowrap rounded-lg sm:rounded-xl shadow-brand-gold-glow w-full sm:w-auto"
            >
              Browse Full Fleet
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWA}
              disabled={!selectedCar}
              className="btn-whatsapp text-xs sm:text-xs py-2.5 sm:py-3 px-5 sm:px-8 whitespace-nowrap rounded-lg sm:rounded-xl shadow-lg w-full sm:w-auto flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {selectedCar ? `Book ${selectedCar.name} on WhatsApp` : "Book Now"}
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingBar;