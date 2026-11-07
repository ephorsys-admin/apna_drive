import { useLocation, useParams, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import {
  ArrowLeft, Users, Settings, Fuel, Calendar, Phone, Mail, CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

/* ─── Vehicle Data ─── */
const carDetailsBySlug = {
  "Swift-Dzire": {
    name: "Maruti Suzuki Swift Dzire", tabname: "Swift-Dzire",
    image: "/SedanCars/dzire.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1499, price24h: 1899, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Camera", "Dual Airbags", "ABS"],
  },
  "Ciaz-Delta": {
    name: "Maruti Suzuki Ciaz Delta", tabname: "Ciaz-Delta",
    image: "/SedanCars/ciaz.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1799, price24h: 2399, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Camera", "Dual Airbags", "ABS"],
  },
  "Tata-Nexon": {
    name: "Tata Nexon", tabname: "Tata-Nexon",
    image: "/SedanCars/Nexon.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1899, price24h: 2399, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  "Hyundai-Exter": {
    name: "Hyundai Exter", tabname: "Hyundai-Exter",
    image: "/SedanCars/exter.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1899, price24h: 2399, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  "Carens-Clavis": {
    name: "Kia Carens Clavis", tabname: "Carens-Clavis",
    image: "/SedanCars/clavis.webp", seater: "7 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 2499, price24h: 2999, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  "Tiago-XT-Rhythm": {
    name: "Tata Tiago XT Rhythm", tabname: "Tiago-XT-Rhythm",
    image: "/HatchbackCars/tiago.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1399, price24h: 1799, category: "Hatchback",
    features: ["AC", "Power Steering", "Harman Music System", "Bluetooth", "USB Charging", "Dual Airbags", "ABS"],
  },
  "Swift-VXi": {
    name: "Maruti Suzuki Swift VXi", tabname: "Swift-VXi",
    image: "/HatchbackCars/swift1.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Power Windows", "Dual Airbags", "ABS"],
  },
  "Baleno-Zeta": {
    name: "Maruti Suzuki Baleno Zeta", tabname: "Baleno-Zeta",
    image: "/HatchbackCars/baleno.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Android Auto / Apple CarPlay", "Bluetooth", "Rear Camera", "Dual Airbags", "ABS"],
  },
  "i20-Asta": {
    name: "Hyundai i20 Asta", tabname: "i20-Asta",
    image: "/HatchbackCars/i20.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Parking Sensors", "Dual Airbags", "ABS"],
  },
  "i10-Nios": {
    name: "Hyundai i10 Nios", tabname: "i10-Nios",
    image: "/HatchbackCars/i10.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "10.25-inch Touchscreen", "Bluetooth", "Wireless Charger", "Rear Camera", "Dual Airbags", "ABS"],
  },
  "Mahindra-XUV-500": {
    name: "Mahindra XUV 500", tabname: "Mahindra-XUV-500",
    image: "/SUVCars/XUV.webp", seater: "7 Seater Car",
    transmission: "Manual", fuel: "Diesel",
    price12h: 2999, price24h: 3599, category: "suv",
    features: ["AWD", "Sunroof", "Leather Seats", "Navigation System"],
  },
  "Mahindra-Thar": {
    name: "Mahindra Thar", tabname: "Mahindra-Thar",
    image: "/SUVCars/thar.webp", seater: "4 Seater Car",
    transmission: "Manual (RWD)", fuel: "Petrol",
    price12h: 3199, price24h: 3599, category: "suv",
    features: ["4x4 Mode", "Off-road Tyres", "Removable Roof", "Hill Assist"],
  },
  "Mahindra-Scorpio-N": {
    name: "Mahindra Scorpio N", tabname: "Mahindra-Scorpio-N",
    image: "/SUVCars/N.webp", seater: "7 Seater Car",
    transmission: "Manual", fuel: "Diesel",
    price12h: 3499, price24h: 3999, category: "suv",
    features: ["4WD", "Sunroof", "Advanced Driver Assist", "Power Steering"],
  },
  "Maruti-Suzuki-Brezza": {
    name: "Maruti Suzuki Brezza", tabname: "Maruti-Suzuki-Brezza",
    image: "/SUVCars/brezza.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1899, price24h: 2399, category: "suv",
    features: ["Touchscreen", "ABS", "Airbags", "Rear Camera", "Cruise Control"],
  },
  "Hyundai-Venue": {
    name: "Hyundai Venue", tabname: "Hyundai-Venue",
    image: "/SUVCars/venue.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1899, price24h: 2399, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  "Maruti-Suzuki-Fronx": {
    name: "Maruti Suzuki Fronx", tabname: "Maruti-Suzuki-Fronx",
    image: "/SUVCars/fronx.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1799, price24h: 2399, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },


  "i20-Sports-Automatic-White": {
    name: "Hyundai i20 Sports Automatic (White)", tabname: "i20-Sports-Automatic-White",
    image: "/HatchbackCars/hyundai-i20-sportz.webp", seater: "5 Seater Car",
    transmission: "Automatic", fuel: "Petrol",
    price12h: 1500, price24h: 2000, category: "Hatchback",
    features: ["Sunroof", "AC", "Touchscreen Infotainment", "Bluetooth", "Rear Camera", "Dual Airbags", "ABS"],
  },
  "KIA-Sonet-Sunroof-Blue": {
    name: "KIA Sonet With Sunroof (Blue)", tabname: "KIA-Sonet-Sunroof-Blue",
    image: "/SUVCars/sonet-blue.webp", seater: "5 Seater Car",
    transmission: "Automatic", fuel: "Petrol",
    price12h: 1800, price24h: 2400, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  "Maruti-Suzuki-Fronx-Automatic-Blue": {
    name: "Maruti Suzuki Fronx (Blue)", tabname: "Maruti-Suzuki-Fronx-Automatic-Blue",
    image: "/SUVCars/fronx-blue.webp", seater: "5 Seater Car",
    transmission: "Automatic", fuel: "Petrol",
    price12h: 1500, price24h: 2000, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  "Maruti-Suzuki-Fronx-Top-Manual-Silver": {
    name: "Maruti Suzuki Fronx Top (Silver)", tabname: "Maruti-Suzuki-Fronx-Top-Manual-Silver",
    image: "/SUVCars/fronx-silver.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1400, price24h: 1800, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  "Maruti-Suzuki-Brezza-Top-Manual-Sunroof-Red": {
    name: "Maruti Suzuki Brezza Top (Red)", tabname: "Maruti-Suzuki-Brezza-Top-Manual-Sunroof-Red",
    image: "/SUVCars/brezza-red.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1800, price24h: 2400, category: "suv",
    features: ["Sunroof", "Touchscreen", "ABS", "Airbags", "Rear Camera", "Cruise Control"],
  },
  "KIA-Clavis-Manual-7-Seater-White": {
    name: "KIA Clavis Manual 7 Seater (White)", tabname: "KIA-Clavis-Manual-7-Seater-White",
    image: "/SedanCars/claviswhite.webp", seater: "7 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 2200, price24h: 2800, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "Rear Camera", "Dual Airbags", "ABS"],
  },
  "KIA-Sonet-Sunroof-White": {
    name: "KIA Sonet (White)", tabname: "KIA-Sonet-Sunroof-White",
    image: "/SUVCars/sonet-white.webp", seater: "5 Seater Car",
    transmission: "Automatic", fuel: "Petrol",
    price12h: 1800, price24h: 2400, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  "Hyundai-Exter-White": {
    name: "Hyundai Exter (White)", tabname: "Hyundai-Exter-White",
    image: "/SUVCars/exter-white.webp", seater: "5 Seater Car",
    transmission: "Manual", fuel: "Petrol",
    price12h: 1600, price24h: 2000, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Rear Camera", "ABS"],
  },
};

const findCarBySlug = (slug) => {
  const norm = decodeURIComponent(slug || "").toLowerCase();
  return Object.values(carDetailsBySlug).find(
    (car) => car.tabname.toLowerCase() === norm
  );
};

/* WhatsApp icon */
const WAIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const SPECS = [
  { key: "transmission", label: "Transmission", icon: <Settings size={14} /> },
  { key: "fuel", label: "Fuel Type", icon: <Fuel size={14} /> },
  { key: "seater", label: "Seating", icon: <Users size={14} /> },
  { label: "Available", value: "Now", icon: <Calendar size={14} /> },
];

const CarDetails = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [priceMode, setPriceMode] = useState(null);

  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const car = state || findCarBySlug(id);

  const mode = priceMode || car?.selectedMode || "24h";
  const priceToShow = mode === "12h" ? car?.price12h : car?.price24h;

  const handleBookNow = () => {
    const message = `Hi! I'd like to book:

*${car.name}*
- Transmission: ${car.transmission}
- Fuel: ${car.fuel}
- Seating: ${car.seater}
- Duration: ${mode}
- Price: ₹${priceToShow}/${mode}

Features: ${car.features?.join(", ")}

Please confirm availability. Thank you!`;

    window.open(
      `https://wa.me/919827474611?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  if (!car) {
    return (
      <div className="min-h-screen bg-ink flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl text-bone" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          Vehicle Not Found
        </h1>
        <button onClick={() => navigate("/cars")} className="btn-primary text-sm">
          Back to Fleet
        </button>
      </div>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
      <SEO
        title={car?.name ? `${car.name} Rental — Apna Drive` : "Vehicle Details"}
        description={
          car?.name
            ? `Book ${car.name} in Bhubaneswar. ₹${car.price24h}/24h self-drive rental. WhatsApp booking, doorstep delivery.`
            : "Premium self-drive rental details."
        }
        url={car?.tabname ? `https://apnadrive.com/cars/${car.tabname}` : "https://apnadrive.com/cars"}
        canonical={car?.tabname ? `https://apnadrive.com/cars/${car.tabname}` : "https://apnadrive.com/cars"}
        image={car?.image}
        keywords="car rental bhubaneswar, self drive car rental, rent car bhubaneswar"
      />

      <div className="min-h-screen bg-brand-dark text-slate-900 pt-[var(--nav-height,72px)]">
        {/* BACK BUTTON */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-5">
          <button
            onClick={() => navigate("/cars", { state: { activeTab: car?.category || "sedan" } })}
            className="flex items-center gap-2 text-slate-500 hover:text-black transition-colors text-sm font-mono group font-medium"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform duration-200 text-brand-cyan" />
            Back to Fleet Catalog
          </button>
        </div>

        {/* MAIN — Asymmetric Split */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-6 lg:gap-8">

            {/* ── LEFT: IMAGE + SPECS ── */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              {/* Image */}
              <motion.div
                variants={fadeUp}
                className="relative overflow-hidden bg-brand-card border border-black/10 rounded-2xl shadow-brand-card"
                style={{ aspectRatio: "16/9" }}
              >
                {!heroLoaded && <div className="absolute inset-0 skeleton" />}
                <img
                  src={car.image}
                  alt={car.name}
                  loading="eager"
                  fetchPriority="high"
                  onLoad={() => setHeroLoaded(true)}
                  onError={() => setHeroLoaded(true)}
                  className="w-full h-full object-cover transition-opacity duration-500"
                  style={{ opacity: heroLoaded ? 1 : 0 }}
                />
                <div className="absolute top-4 left-4">
                  <span className="section-eyebrow">
                    ◈ {car.category?.toUpperCase()}
                  </span>
                </div>
              </motion.div>

              {/* Specs grid */}
              <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {SPECS.map((spec, i) => (
                  <div
                    key={i}
                    className="bg-[#f8fafc] border border-slate-200 p-4 rounded-xl shadow-sm"
                  >
                    <div className="flex items-center gap-1.5 text-brand-cyan mb-2">
                      {spec.icon}
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#0ea5e9]/70 font-semibold">
                        {spec.label}
                      </span>
                    </div>
                    <div
                      className="text-black font-bold text-sm"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {spec.value || car[spec.key]}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Features */}
              {car.features?.length > 0 && (
                <motion.div
                  variants={fadeUp}
                  className="bg-[#f8fafc] border border-slate-200 p-6 rounded-2xl shadow-brand-card"
                >
                  <h3 className="text-xs font-mono text-brand-cyan uppercase tracking-widest mb-4 font-semibold">
                    Included Vehicle Features
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {car.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2.5 bg-white border border-slate-200 px-3.5 py-2 rounded-xl">
                        <CheckCircle2 size={15} className="text-brand-lime flex-shrink-0" />
                        <span className="text-gray-700 text-sm font-medium">{f}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* ── RIGHT: TITLE + BOOKING ── */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              {/* Title */}
              <motion.div variants={fadeUp} className="bg-[#f8fafc] border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-brand-card">
                <span className="section-eyebrow block mb-3">Self-Drive Vehicle</span>
                <h1
                  className="text-black leading-none mb-3 font-bold"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {car.name}
                </h1>
                {/* Stars */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-brand-gold text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-slate-500 text-xs font-mono font-medium">4.9 (128+ verified rentals)</span>
                </div>
              </motion.div>

              {/* Pricing */}
              <motion.div variants={fadeUp} className="bg-[#f8fafc] border border-slate-200 p-6 rounded-2xl shadow-brand-card">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest font-semibold">
                    Rental Duration
                  </span>
                  <div className="flex gap-1.5">
                    {["12h", "24h"].map((m) => (
                      <button
                        key={m}
                        onClick={() => setPriceMode(m)}
                        className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wide border rounded-xl font-bold transition-all duration-200 ${
                          mode === m
                            ? "bg-drive-gradient text-white border-transparent shadow-brand-gold-glow"
                            : "text-slate-600 bg-white border border-slate-200 hover:border-brand-cyan/40 hover:text-black"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className="text-5xl sm:text-6xl text-drive-gradient font-bold"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    ₹{priceToShow?.toLocaleString("en-IN")}
                  </span>
                  <span className="text-slate-500 font-mono text-sm font-medium">/{mode}</span>
                </div>

                {/* PRIMARY — WhatsApp */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookNow}
                  className="btn-whatsapp text-base py-4 mb-3.5 rounded-xl font-bold shadow-lg"
                  id="detail-whatsapp-cta"
                >
              
                  Book Now Now
                </motion.button>

                {/* SECONDARY — Call */}
                <a href="tel:+919827474611" className="w-full block">
                  <button className="w-full btn-outline flex items-center justify-center gap-2 text-sm py-3.5 rounded-xl font-semibold">
                    <Phone size={15} className="text-brand-cyan" />
                    Call to Reserve (+91 9827474611
)
                  </button>
                </a>
              </motion.div>

              {/* Policies */}
              <motion.div variants={fadeUp} className="bg-[#f8fafc] border border-slate-200 p-6 rounded-2xl shadow-brand-card">
                <h3 className="text-xs font-mono text-brand-cyan uppercase tracking-widest mb-4 font-semibold">
                  Rental Policies &amp; Inclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-700 font-medium">
                  {[
                    "Valid Indian DL required at vehicle pickup",
                    "Fuel not included — return at same fuel level",
                    "Fully refundable security deposit required",
                    "Outstation trips supported — custom rates available",
                    "24/7 Roadside Assistance & Support",
                  ].map((p, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-cyan flex-shrink-0 shadow-brand-glow" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Contact info */}
              <motion.div
                variants={fadeUp}
                className="bg-[#f8fafc] border border-slate-200 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                  <Phone size={14} className="text-brand-gold" />
                  <span className="font-mono text-black">+91 9827474611</span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-slate-200" />
                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                  <Mail size={14} className="text-brand-lime" />
                  <span className="font-mono text-black font-semibold">support@apnadrive.com</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CarDetails;

