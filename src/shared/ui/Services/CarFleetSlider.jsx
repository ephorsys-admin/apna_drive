import { useState, useRef, useEffect, memo, forwardRef } from "react";
import TypingText from "../../helpers/TypingText";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Users, Fuel, Cog, ArrowUpRight } from "lucide-react";

const cars = [
  { id: 1, name: "TATA Tiago", brand: "TATA", model: "Tiago", type: "Petrol", transmission: "Manual", seater: 5, price12h: 1399, price24h: 1799, image: "/HatchbackCars/tiago.webp", category: "car" },
  { id: 2, name: "Maruti Suzuki Swift", brand: "Maruti Suzuki", model: "Swift", type: "Petrol", transmission: "Manual", seater: 5, price12h: 1499, price24h: 1899, image: "/HatchbackCars/swift1.webp", category: "car" },
  { id: 3, name: "Maruti Suzuki Brezza", brand: "Maruti Suzuki", model: "Brezza", type: "Petrol", transmission: "Manual", seater: 5, price12h: 1899, price24h: 2399, image: "/SUVCars/brezza.webp", category: "car" },
  { id: 4, name: "Kia Carens Clavis", brand: "Kia", model: "Carens Clavis", type: "Petrol", transmission: "Automatic", seater: 7, price12h: 2699, price24h: 3299, image: "/SedanCars/clavis.webp", category: "car" },
  { id: 5, name: "Fronx (Red)", brand: "Maruti Suzuki", model: "Fronx (Red)", type: "Petrol", transmission: "Automatic", seater: 5, price12h: 1599, price24h: 1999, image: "/SUVCars/1.webp", category: "car" },
  { id: 6, name: "Baleno (White/Blue)", brand: "Maruti Suzuki", model: "Baleno", type: "Petrol", transmission: "Manual", seater: 5, price12h: 1499, price24h: 1799, image: "/HatchbackCars/baleno.webp", category: "car" },
  { id: 7, name: "Venue (Black/White)", brand: "Hyundai", model: "Venue", type: "Petrol", transmission: "Automatic", seater: 5, price12h: 1799, price24h: 2399, image: "/SUVCars/venue.webp", category: "car" },
  { id: 8, name: "Fronx (White/Blue)", brand: "Maruti Suzuki", model: "Fronx", type: "Petrol", transmission: "Manual", seater: 5, price12h: 1499, price24h: 1799, image: "/SUVCars/fronx.webp", category: "car" },
  { id: 9, name: "Hyundai i20 (White)", brand: "Hyundai", model: "i20 (White)", type: "Petrol", transmission: "Manual", seater: 5, price12h: 1499, price24h: 1799, image: "/HatchbackCars/i20.webp", category: "car" },
  { id: 10, name: "Bajaj pulser 150", brand: "Bajaj", model: "Pulsar 150", type: "Petrol", transmission: "Manual", seater: 2, price12h: 699, price24h: 999, image: "/Bikes/pulsar150.webp", category: "bike" },
  { id: 11, name: "Jupiter 125", brand: "TVS", model: "Jupiter 125", type: "Petrol", transmission: "Automatic", seater: 2, price12h: 699, price24h: 999, image: "/Bikes/jupiter.webp", category: "bike" },
];

const MemoTypingText = memo(TypingText);

// px per second — auto-scroll speed when idle
const AUTO_SPEED = 60;
// how much the drag "sticks" to your finger (1 = 1:1)
const DRAG_SENSITIVITY = 1;
// momentum decay per frame after release (closer to 1 = glides further)
const MOMENTUM_DECAY = 0.94;

export default function CarFleetSlider() {
  const navigate = useNavigate();

  const trackRef = useRef(null);
  const positionRef = useRef(0);   // current translateX, always <= 0
  const halfWidthRef = useRef(0);  // width of ONE copy of the list
  const rafRef = useRef(null);

  const draggingRef = useRef(false);
  const pausedRef = useRef(false);   // desktop hover-pause
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTRef = useRef(0);
  const velocityRef = useRef(0);     // px/frame carried into momentum
  const flingRef = useRef(0);

  const marqueeCars = [...cars, ...cars];

  // measure one copy's width, remeasure on resize/orientation change
  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        halfWidthRef.current = trackRef.current.scrollWidth / 2;
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // main animation loop
  useEffect(() => {
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const half = halfWidthRef.current;

      if (!draggingRef.current) {
        if (Math.abs(flingRef.current) > 0.05) {
          positionRef.current += flingRef.current;
          flingRef.current *= MOMENTUM_DECAY;
        } else if (!pausedRef.current && half > 0) {
          positionRef.current -= AUTO_SPEED * dt;
        }
      }

      // seamless infinite wrap
      if (half > 0) {
        if (positionRef.current <= -half) positionRef.current += half;
        if (positionRef.current > 0) positionRef.current -= half;
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${positionRef.current}px,0,0)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const onPointerDown = (e) => {
    draggingRef.current = true;
    flingRef.current = 0;
    const x = e.clientX;
    dragStartXRef.current = x;
    dragStartPosRef.current = positionRef.current;
    lastXRef.current = x;
    lastTRef.current = performance.now();
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    const x = e.clientX;
    const now = performance.now();
    const delta = (x - dragStartXRef.current) * DRAG_SENSITIVITY;
    positionRef.current = dragStartPosRef.current + delta;

    const dt = Math.max(now - lastTRef.current, 1);
    velocityRef.current = ((x - lastXRef.current) / dt) * 16.7; // px per ~frame
    lastXRef.current = x;
    lastTRef.current = now;
  };

  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    flingRef.current = velocityRef.current;
  };

  return (
    <section className="relative w-full overflow-hidden bg-brand-dark py-16 sm:py-20">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="mb-12 sm:mb-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <span className="section-eyebrow">◈ Premium Verified Fleet</span>
          </motion.div>
          <h2
            id="how-it-works-heading"
            className="text-black leading-none font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              letterSpacing: "0.01em",
            }}
          >
            our<span className="text-drive-gradient"> Fleet</span>
          </h2>
        </div>
      </div>

      {/* ── Full-bleed continuous, draggable marquee ── */}
      <div
        className="relative w-full select-none"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => {
          pausedRef.current = false;
          endDrag();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ touchAction: "pan-y", cursor: "grab" }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div ref={trackRef} className="flex gap-6 w-max will-change-transform">
            {marqueeCars.map((car, index) => (
              <CarCard key={`${car.id}-${index}`} car={car} navigate={navigate} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const CarCard = memo(
  forwardRef(function CarCard({ car, navigate }, ref) {
    const [priceMode, setPriceMode] = useState("12h");

    const handleBookNow = () => {
      navigate(car.category === "bike" ? "/bike" : "/cars");
    };

    const specs = [
      { icon: Users, label: `${car.seater} Seats` },
      { icon: Fuel, label: car.type },
      { icon: Cog, label: car.transmission },
    ];

    return (
      <div
        ref={ref}
        className="group relative w-[86vw] sm:w-[320px] flex-shrink-0 rounded-3xl overflow-hidden border border-white/10 bg-brand-card shadow-brand-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-cyan/40 hover:shadow-brand-glow"
      >
        <div className="relative w-full aspect-[16/11] overflow-hidden">
          <img
            src={car.image}
            alt={car.name}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 pointer-events-none"
          />
          <span className="absolute top-3 left-3 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-white">
            {car.category === "bike" ? "Bike" : "Self-Drive Car"}
          </span>
          <div className="absolute bottom-3 left-3">
            <div className="inline-flex flex-col rounded-lg bg-black/20 backdrop-blur-lg border border-white/10 px-2.5 py-1.5">
              <span className="text-[8px] font-bold uppercase tracking-[0.15em] text-[#F4C430]">
                {car.brand}
              </span>
              <h3 className="text-sm font-extrabold uppercase text-white leading-tight">
                {car.model}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 mb-4">
            {specs.map(({ icon: Icon, label }, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-1.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <Icon size={15} className="text-brand-cyan" strokeWidth={1.75} />
                <span className="text-[10px] font-semibold text-slate-300 text-center leading-tight px-1">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex bg-white/5 border border-white/10 rounded-full p-1 mb-3">
            {["12h", "24h"].map((mode) => (
              <button
                key={mode}
                onClick={() => setPriceMode(mode)}
                className={`flex-1 text-[11px] uppercase font-black py-1.5 rounded-full transition-all duration-200 ${
                  priceMode === mode
                    ? "bg-drive-gradient text-brand-dark shadow-sm"
                    : "text-black/70 hover:text-black/90"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">
                Starting at
              </span>
              <span className="text-xl font-extrabold text-drive-gradient tracking-wide leading-none">
                ₹{priceMode === "12h" ? car.price12h : car.price24h}
              </span>
            </div>
            <button
              onClick={handleBookNow}
              className="flex items-center gap-1.5 bg-black text-white font-extrabold text-[11px] uppercase py-2.5 px-4 rounded-xl whitespace-nowrap"
            >
              Book Now
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    );
  }),
);