import React from "react";


const BRANDS = [
  {
    name: "Maruti Suzuki",
    logo: "https://cdn.simpleicons.org/suzuki/0F766E",
  },
  {
    name: "Hyundai",
    logo: "https://cdn.simpleicons.org/hyundai/0F766E",
  },
  {
    name: "Tata Motors",
    logo: "https://cdn.simpleicons.org/tata/0F766E",
  },
  {
    name: "Mahindra",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/55/Mahindra_Rise_Logo.svg",
  },
  {
    name: "Kia",
    logo: "https://cdn.simpleicons.org/kia/0F766E",
  },
  {
    name: "Royal Enfield",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/67/Royal_Enfield_logo.svg",
  },
  {
    name: "Bajaj",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/31/Bajaj_Auto_logo.svg",
  },
  {
    name: "TVS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9e/TVS_Motor_Company_logo.svg",
  },
  {
    name: "Honda",
    logo: "https://cdn.simpleicons.org/honda/0F766E",
  },
  {
    name: "Toyota",
    logo: "https://cdn.simpleicons.org/toyota/0F766E",
  },
];

const TrustedBrands = () => {
  const items = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section
      className="bg-slate-100 border-y border-slate-300 py-6 overflow-hidden relative"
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
             <img
  src={brand.logo}
  alt={brand.name}
  title={brand.name}
  className="h-8 sm:h-9 w-auto object-contain text-black opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
  loading="lazy"
/>
              <span className="text-brand-navy text-xs font-bold">◈</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;