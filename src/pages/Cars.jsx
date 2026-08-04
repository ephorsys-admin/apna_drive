import React from "react";
import CarServices from "../components/Car/CarServices";
import SEO from "../components/SEO";

function Cars() {
  return (
    <>
      <SEO
        title="Car Rentals — Sedans, Hatchbacks & SUVs | Apna Drive Bhubaneswar"
        description="Find the best self-drive cars in Bhubaneswar with Apna Drive. Choose premium hatchbacks, sedans, and SUVs with easy WhatsApp booking and transparent pricing."
        url="https://rentridecar.com/cars"
        canonical="https://rentridecar.com/cars"
        keywords="car rental bhubaneswar, sedan rental bhubaneswar, suv rental bhubaneswar, hatchback rental bhubaneswar, car hire"
      />

      {/* Editorial page header */}
      <div
        className="bg-brand-dark pt-[var(--nav-height,72px)] border-b border-black/10"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <span className="section-eyebrow block mb-3">◈ Our Fleet Catalog</span>
          <h1
            className="text-black leading-none font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              letterSpacing: "0.01em",
            }}
          >
            Rent a Car in{" "}
            <span className="text-drive-gradient">Bhubaneswar</span>
          </h1>
          <p
            className="text-slate-300 text-sm sm:text-base mt-3 max-w-xl font-medium"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Sedans, hatchbacks &amp; SUVs — all with WhatsApp booking, doorstep
            delivery, and zero hidden charges.
          </p>
        </div>
      </div>

      <CarServices />
    </>
  );
}

export default Cars;

