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
      className="bg-ash border-y border-bone/5 py-16 sm:py-24"
      aria-labelledby="local-seo-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">

          {/* Left — editorial text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow block mb-5">◈ Serving Bhubaneswar</span>
            <h2
              id="local-seo-heading"
              className="text-bone leading-none mb-5"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              Self-Drive Cars Near
              <br />
              <span style={{ color: "var(--gold)" }}>KIIT &amp; Beyond</span>
            </h2>
            <p
              className="text-bone/50 text-sm leading-relaxed mb-6 max-w-md"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Apna Drive is the preferred self-drive car rental service for KIIT
              students, Infocity professionals, and families across Bhubaneswar.
              We cover all major areas with doorstep vehicle delivery.
            </p>

            {/* Areas */}
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="text-[11px] text-bone/40 bg-ink border border-bone/5 px-3 py-1.5 font-mono uppercase tracking-wide"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — popular cars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="text-[11px] font-mono text-bone/25 uppercase tracking-widest mb-5">
              Popular Vehicles
            </h3>
            <div className="divide-y divide-bone/5">
              {POPULAR_CARS.map((car, i) => (
                <Link
                  key={i}
                  to={car.href}
                  className="group flex items-center justify-between py-4 hover:bg-carbon/40 px-2 transition-colors duration-200"
                >
                  <span className="text-sm text-bone/60 group-hover:text-bone transition-colors duration-200">
                    {car.name} Self Drive Rental
                  </span>
                  <span className="text-gold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <Link
              to="/cars"
              className="inline-flex items-center gap-2 mt-5 text-sm text-bone/30 hover:text-bone transition-colors duration-200 font-mono"
            >
              View Full Fleet →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BhubaneswarCarRental;
