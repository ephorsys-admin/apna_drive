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
        className="bg-ink pt-[var(--nav-height,72px)] border-b border-bone/5"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <span className="section-eyebrow block mb-3">◈ Our Fleet</span>
          <h1
            className="text-bone leading-none"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              letterSpacing: "0.01em",
            }}
          >
            Rent a Car in{" "}
            <span style={{ color: "var(--gold)" }}>Bhubaneswar</span>
          </h1>
          <p
            className="text-bone/40 text-sm mt-3 max-w-xl"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Sedans, hatchbacks & SUVs — all with WhatsApp booking, doorstep
            delivery, and zero hidden charges.
          </p>
        </div>
      </div>

      <CarServices />
    </>
  );
}

export default Cars;
