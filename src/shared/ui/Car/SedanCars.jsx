import React from "react";
import VehicleCard from "../../ui/Car/VehicleCard";

const SEDAN_CARS = [
  {
    id: 1, name: "Maruti Suzuki Swift Dzire", tabname: "Swift-Dzire",
    image: "/SedanCars/dzire.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Camera", "Dual Airbags", "ABS"],
  },
  {
    id: 2, name: "Maruti Suzuki Ciaz Delta", tabname: "Ciaz-Delta",
    image: "/SedanCars/ciaz.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1799, price24h: 2399, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Camera", "Dual Airbags", "ABS"],
  },
  {
    id: 3, name: "Tata Nexon", tabname: "Tata-Nexon",
    image: "/SedanCars/Nexon.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  {
    id: 4, name: "Hyundai Exter", tabname: "Hyundai-Exter",
    image: "/SedanCars/exter.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1899, price24h: 2399, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  {
    id: 5, name: "Kia Carens Clavis", tabname: "Carens-Clavis",
    image: "/SedanCars/clavis.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 2499, price24h: 2999, category: "sedan",
    features: ["5 Star Safety", "Sunroof", "JBL Speakers", "360 Camera"],
  },
  {
    id: 6, name: "KIA Clavis (White)", tabname: "KIA-Clavis-Manual-7-Seater-White",
    image: "/SedanCars/claviswhite.webp", seater: "7 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 2200, price24h: 2800, category: "sedan",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "Rear Camera", "Dual Airbags", "ABS"],
  },
];

const SedanCars = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8 pb-5 border-b border-black/10">
          <div>
            <span className="section-eyebrow block mb-2">Sedan Fleet</span>
            <h2
              className="text-black leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {SEDAN_CARS.length} Sedans <span className="text-drive-gradient">Available</span>
            </h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEDAN_CARS.map((car, i) => (
            <VehicleCard key={car.id} vehicle={car} type="car" index={i} featured={false} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SedanCars;