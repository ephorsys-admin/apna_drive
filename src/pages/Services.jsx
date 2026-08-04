import React, { useEffect, useState, memo } from "react";

import about from "../assets/about.avif";
import one from "../assets/Services/one.avif";
import FeaturesSection from "../components/Services/FeatureServices";
import OurService from "../components/Services/Ourservice";
import BgHero from "../helpers/BgHero";
import TypingText from "../shared/helpers/TypingText";
import SEO from "../components/SEO";

const MemoTypingText = memo(TypingText);
function Services() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <SEO
        title="Services"
        description="Explore Rent Ride Car services in Bhubaneswar, including self-drive car and bike rentals, premium vehicles, and easy online booking with flexible duration options."
        url="https://rentridecar.com/services"
        canonical="https://rentridecar.com/services"
        keywords="car rental services bhubaneswar, bike rental services bhubaneswar, self drive rental services, car hire services" 
      />
      {/* Hero Section */}
      <BgHero
        imgSrc="/Services/lambo.webp"
        imgAlt=""
        heading="Explore Our Services"
        Home="Home"
        service="Services"
      />
      {/* Services Intro Section */}
      <section className="bg-brand-dark py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative flex justify-center">
            {/* Glow */}
            <div className="absolute inset-0 bg-brand-cyan/20 blur-3xl rounded-full pointer-events-none"></div>

            {/* Image Card */}
            <div className="relative bg-brand-card border border-black/10 rounded-3xl p-4 shadow-brand-card">
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/Services/one.webp"
                  loading="eager"
                  decoding="async"
                  alt="Car Rental Services"
                  className="
      w-full max-w-xl
      h-[320px]
      sm:h-[380px]
      md:h-[400px]
      lg:h-[480px]
      object-contain
      rounded-2xl
    "
                />

                {/* Shining Overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: "-100%",
                    background:
                      "linear-gradient(120deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%)",
                    animation: "shineMove 2.5s ease-in-out infinite",
                    pointerEvents: "none",
                    transform: "rotate(25deg)",
                  }}
                />
              </div>

              {/* Floating Badge 1 - Top Left */}
              <div className="absolute -top-4 -left-4 bg-brand-card border border-black/10 px-4 py-2 rounded-xl shadow-lg">
                <p className="text-sm font-semibold text-black">
                  🚗 Instant Booking
                </p>
              </div>

              {/* Floating Badge 2 - Bottom Right */}
              <div className="absolute -bottom-4 -right-4 bg-brand-card border border-black/10 px-4 py-2 rounded-xl shadow-lg">
                <p className="text-sm font-semibold text-black">
                  🛡️ Fully Insured
                </p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="text-black space-y-6 md:space-y-8 lg:space-y-10">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-black">
              <MemoTypingText
                text="Premium Car Rental Experience"
                show={isVisible}
                speed={30}
                color="#0f172a"
              />
            </h2>

            {/* Feature Item */}
            <div className="flex gap-4 md:gap-5 items-start">
              <div className="p-3 md:p-4 bg-[#f8fafc] border border-slate-200 rounded-xl text-xl md:text-2xl">
                🚀
              </div>
              <div>
                <p className="text-base md:text-lg font-bold text-black">
                  Instant Car Booking
                </p>
                <p className="text-gray-700 text-sm mt-1 font-normal">
                  Book your ride in seconds with live availability and quick
                  WhatsApp confirmation.
                </p>
              </div>
            </div>

            {/* Feature Item */}
            <div className="flex gap-4 md:gap-5 items-start">
              <div className="p-3 md:p-4 bg-[#f8fafc] border border-slate-200 rounded-xl text-xl md:text-2xl">
                🛡️
              </div>
              <div>
                <p className="text-base md:text-lg font-bold text-black">
                  Safe &amp; Insured Vehicles
                </p>
                <p className="text-gray-700 text-sm mt-1 font-normal">
                  All vehicles are insured, sanitized, and safety-checked before
                  delivery.
                </p>
              </div>
            </div>

            {/* Feature Item */}
            <div className="flex gap-4 md:gap-5 items-start">
              <div className="p-3 md:p-4 bg-[#f8fafc] border border-slate-200 rounded-xl text-xl md:text-2xl">
                💳
              </div>
              <div>
                <p className="text-base md:text-lg font-bold text-black">
                  Flexible Rental Plans
                </p>
                <p className="text-gray-700 text-sm mt-1 font-normal">
                  Choose 12h or 24h plans with 100% transparent pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}

      <FeaturesSection />

      <section>
        <OurService />
      </section>
    </>
  );
}

export default Services;

