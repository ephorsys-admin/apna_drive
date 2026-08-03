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
  // Duplicate for seamless loop
  const items = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section
      className="bg-ash border-y border-bone/5 py-6 overflow-hidden"
      aria-label="Vehicle brands we offer"
    >
      <div className="relative flex overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, #111111, transparent)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, #111111, transparent)",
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
              className="flex items-center gap-4 flex-shrink-0 px-6"
            >
              <span
                className="text-[11px] font-mono text-bone/25 uppercase tracking-[0.2em] whitespace-nowrap"
              >
                {brand}
              </span>
              <span className="text-gold/20 text-xs">◈</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;
