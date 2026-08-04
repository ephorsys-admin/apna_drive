import React from "react";

const BRANDS = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata Motors",
  "Mahindra",
  "Kia",
  "Royal Enfield",
  "Bajaj",
  "TVS",
  "Honda",
  "Toyota",
];

const TrustedBrands = () => {
  const items = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section
      className="bg-slate-100 border-y border-slate-300 py-5 overflow-hidden relative"
      aria-label="Vehicle brands we offer"
    >
      <div className="relative flex overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, #F1F5F9, transparent)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, #F1F5F9, transparent)",
          }}
        />

        {/* Track */}
        <div
          className="flex items-center"
          style={{ animation: "marquee 30s linear infinite" }}
          aria-hidden="true"
        >
          {items.map((brand, i) => (
            <div
              key={i}
              className="flex items-center gap-5 flex-shrink-0 px-8"
            >
              <span
                className="text-xs font-mono text-slate-800 uppercase tracking-[0.2em] whitespace-nowrap font-extrabold hover:text-brand-blue transition-colors"
              >
                {brand}
              </span>
              <span className="text-brand-navy text-xs font-bold">◈</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;


