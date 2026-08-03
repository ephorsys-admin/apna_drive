import React, { useState } from "react";
import { motion } from "framer-motion";
import { Car, Bike, MapPin, ChevronDown } from "lucide-react";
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
  { id: "sedan", label: "Sedan", type: "car" },
  { id: "hatchback", label: "Hatchback", type: "car" },
  { id: "suv", label: "SUV", type: "car" },
  { id: "bike", label: "Bike / Scooter", type: "bike" },
];

const DURATIONS = ["12 Hours", "24 Hours"];

const BookingBar = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("sedan");
  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("24h");
  const [locationOpen, setLocationOpen] = useState(false);

  const handleSearch = () => {
    const cat = VEHICLE_CATEGORIES.find((c) => c.id === category);
    if (cat?.type === "bike") {
      navigate("/bike");
    } else {
      navigate("/cars", { state: { activeTab: category } });
    }
  };

  const handleWA = () => {
    const cat = VEHICLE_CATEGORIES.find((c) => c.id === category);
    const msg = `Hi! I'd like to rent a ${cat?.label || "vehicle"} from ${
      location || "KIIT area"
    } for ${duration}.`;
    window.open(
      `https://wa.me/919658041110?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <section
      className="bg-ash border-y border-bone/5 py-10 sm:py-14"
      aria-label="Quick vehicle search"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-6">
          <span className="section-eyebrow block mb-2">◈ Quick Book</span>
          <h2
            className="text-bone leading-none"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              letterSpacing: "0.01em",
            }}
          >
            Find Your Vehicle
          </h2>
        </div>

        {/* Booking strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto_auto] gap-3">
          {/* Category */}
          <div>
            <label className="text-[10px] font-mono text-bone/25 uppercase tracking-widest block mb-1.5">
              Vehicle Type
            </label>
            <div className="flex flex-wrap gap-1.5">
              {VEHICLE_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-xs font-mono uppercase tracking-wide border transition-all duration-200 ${
                    category === c.id
                      ? "bg-gold text-ink border-gold"
                      : "text-bone/50 border-bone/10 hover:border-bone/30 hover:text-bone"
                  }`}
                >
                  {c.type === "bike" ? <Bike size={11} /> : <Car size={11} />}
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pickup location */}
          <div className="relative">
            <label className="text-[10px] font-mono text-bone/25 uppercase tracking-widest block mb-1.5">
              Pickup Location
            </label>
            <button
              type="button"
              onClick={() => setLocationOpen(!locationOpen)}
              className="w-full flex items-center justify-between bg-ink border border-bone/10 hover:border-bone/20 px-4 py-2.5 text-sm text-left transition-colors"
              style={{ borderRadius: 0, fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="flex items-center gap-2">
                <MapPin size={12} className="text-bone/30" />
                <span className={location ? "text-bone" : "text-bone/25"}>
                  {location || "Select area…"}
                </span>
              </span>
              <ChevronDown size={12} className="text-bone/30" />
            </button>
            {locationOpen && (
              <div className="absolute top-full left-0 right-0 z-20 bg-carbon border border-bone/10 border-t-0">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => { setLocation(loc); setLocationOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-ash transition-colors ${
                      location === loc ? "text-gold" : "text-bone/50"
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
            <label className="text-[10px] font-mono text-bone/25 uppercase tracking-widest block mb-1.5">
              Duration
            </label>
            <div className="flex gap-1">
              {["12h", "24h"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`px-4 py-2.5 text-xs font-mono uppercase tracking-wide border transition-all duration-200 ${
                    duration === d
                      ? "bg-gold text-ink border-gold"
                      : "text-bone/50 border-bone/10 hover:border-bone/30 hover:text-bone"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Browse fleet */}
          <div className="flex flex-col justify-end">
            <span className="text-[10px] font-mono text-transparent mb-1.5">_</span>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleSearch}
              className="btn-primary text-sm py-2.5 px-6 whitespace-nowrap"
            >
              Browse Fleet
            </motion.button>
          </div>

          {/* WhatsApp book */}
          <div className="flex flex-col justify-end">
            <span className="text-[10px] font-mono text-transparent mb-1.5">_</span>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleWA}
              className="btn-whatsapp text-sm py-2.5 px-4 whitespace-nowrap"
              style={{ borderRadius: 0 }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book Now
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingBar;
