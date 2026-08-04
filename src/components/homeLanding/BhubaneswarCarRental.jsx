import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";

const SERVICE_AREAS = [
  "KIIT University", "KIIT Road", "KIIT Square", "Patia",
  "Chandrasekharpur", "Infocity", "Infocity Road", "Bhubaneswar",
];

const POPULAR_CARS = [
  { name: "Swift Dzire", href: "/cars/Swift-Dzire" },
  { name: "Tata Nexon", href: "/cars/Tata-Nexon" },
  { name: "Mahindra Thar", href: "/cars/Mahindra-Thar" },
  { name: "Mahindra Scorpio N", href: "/cars/Mahindra-Scorpio-N" },
  { name: "Hyundai Venue", href: "/cars/Hyundai-Venue" },
  { name: "Kia Carens", href: "/cars/Carens-Clavis" },
];

const BhubaneswarCarRental = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-slate-50 border-y border-slate-200 py-16 sm:py-24 relative overflow-hidden text-slate-900"
      aria-labelledby="local-seo-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center">

          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-slate-200/80 text-slate-900 border border-slate-300 shadow-sm mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Serving Bhubaneswar &amp; KIIT
            </span>
            <h2
              id="local-seo-heading"
              className="text-slate-900 leading-none mb-5 font-black"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                letterSpacing: "0.01em",
              }}
            >
              <span className="text-slate-900 block">Self-Drive Vehicles Near</span>
              <span className="text-drive-gradient">KIIT &amp; Beyond</span>
            </h2>
            <p
              className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6 max-w-lg font-medium"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Apna Drive is the #1 rated self-drive rental service for KIIT
              students, Infocity techies, and local families across Bhubaneswar.
              Enjoy instant WhatsApp booking with doorstep vehicle delivery.
            </p>

            {/* Service Areas */}
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="text-xs text-slate-900 bg-white border border-slate-300 px-3.5 py-1.5 rounded-xl font-mono uppercase tracking-wide shadow-sm font-bold hover:bg-slate-900 hover:text-black hover:border-slate-900 transition-all duration-200 cursor-default"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — popular cars bento card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white border-2 border-slate-200 p-6 sm:p-8 rounded-3xl shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
              <h3 className="text-xs font-mono text-slate-900 uppercase tracking-widest font-black flex items-center gap-2">
                <span className="text-brand-blue">◈</span> Popular Fleet Vehicles
              </h3>
              <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                Instant Availability
              </span>
            </div>

            <div className="space-y-2.5">
              {POPULAR_CARS.map((car, i) => (
                <Link
                  key={i}
                  to={car.href}
                  className="group flex items-center justify-between py-3 px-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-slate-900 hover:border-slate-900 transition-all duration-200 shadow-sm"
                >
                  <span className="text-sm font-bold text-slate-900 group-hover:text-black transition-colors duration-200">
                    {car.name} Self Drive Rental
                  </span>
                  <span className="text-slate-900 group-hover:text-brand-gold text-sm font-black transition-all duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <Link
              to="/cars"
              className="mt-6 w-full btn-primary py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2"
            >
              <span>View Full Fleet Catalog</span>
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BhubaneswarCarRental;
