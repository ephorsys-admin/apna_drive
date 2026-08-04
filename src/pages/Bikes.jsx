import React from "react";
import BikeService from "../components/BIke/BIkeSevice";
import SEO from "../components/SEO";

const Bikes = () => {
  return (
    <>
      <SEO
        title="Bike Rentals in Bhubaneswar | Apna Drive"
        description="Rent premium bikes in Bhubaneswar with Apna Drive. Royal Enfield, Bajaj Pulsar, TVS Jupiter and more — 12h/24h plans, WhatsApp booking."
        url="https://rentridecar.com/bikes"
        canonical="https://rentridecar.com/bikes"
        keywords="bike rental bhubaneswar, self drive bike rental, bike hire bhubaneswar, bike rental service"
      />

      {/* Editorial page header */}
      <div className="bg-brand-dark pt-[var(--nav-height,72px)] border-b border-black/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <span className="section-eyebrow block mb-3">◈ Two-Wheeler Fleet</span>
          <h1
            className="text-black leading-none font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              letterSpacing: "0.01em",
            }}
          >
            Rent a Bike in{" "}
            <span className="text-drive-gradient">Bhubaneswar</span>
          </h1>
          <p
            className="text-slate-300 text-sm sm:text-base mt-3 max-w-xl font-medium"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Royal Enfield, Bajaj Pulsar, TVS Jupiter — all available on 12h &amp;
            24h rental plans with WhatsApp booking.
          </p>
        </div>
      </div>

      <BikeService />
    </>
  );
};

export default Bikes;

