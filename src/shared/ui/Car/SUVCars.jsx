import React from "react";
import VehicleCard from "../../ui/Car/VehicleCard";

const SUV_CARS = [
  {
    id: 1, name: "Mahindra XUV 500", tabname: "Mahindra-XUV-500",
    image: "/SUVCars/XUV.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Diesel", price12h: 2999, price24h: 3599, category: "suv",
    features: ["AWD", "Sunroof", "Leather Seats", "Navigation System"],
  },
  {
    id: 2, name: "Mahindra Thar", tabname: "Mahindra-Thar",
    image: "/SUVCars/thar.webp", seater: "4 Seater Car", transmission: "Manual (RWD)",
    fuel: "Petrol", price12h: 3199, price24h: 3599, category: "suv",
    features: ["4x4 Mode", "Off-road Tyres", "Removable Roof", "Hill Assist"],
  },
  {
    id: 3, name: "Mahindra Scorpio N", tabname: "Mahindra-Scorpio-N",
    image: "/SUVCars/N.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Diesel", price12h: 3499, price24h: 3999, category: "suv",
    features: ["4WD", "Sunroof", "Advanced Driver Assist", "Power Steering"],
  },
  {
    id: 4, name: "Maruti Suzuki Brezza", tabname: "Maruti-Suzuki-Brezza",
    image: "/SUVCars/brezza.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "suv",
    features: ["Touchscreen", "ABS", "Airbags", "Rear Camera", "Cruise Control"],
  },
  {
    id: 5, name: "Hyundai Venue", tabname: "Hyundai-Venue",
    image: "/SUVCars/venue.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
  {
    id: 6, name: "Maruti Suzuki Fronx", tabname: "Maruti-Suzuki-Fronx",
    image: "/SUVCars/fronx.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1799, price24h: 2399, category: "suv",
    features: ["Sunroof", "Wireless Android Auto", "Airbags", "Parking Sensors"],
  },
];

const SUVCars = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8 pb-5 border-b border-black/10">
          <div>
            <span className="section-eyebrow block mb-2">SUV Fleet</span>
            <h2
              className="text-black leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {SUV_CARS.length} SUVs <span className="text-drive-gradient">Available</span>
            </h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUV_CARS.map((car, i) => (
            <VehicleCard key={car.id} vehicle={car} type="car" index={i} featured={i === 0} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SUVCars;