import React from "react";
import VehicleCard from "../../ui/Car/VehicleCard";

const HATCHBACK_CARS = [
  {
    id: 1, name: "Tata Tiago XT Rhythm", tabname: "Tiago-XT-Rhythm",
    image: "/HatchbackCars/tiago.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1399, price24h: 1799, category: "Hatchback",
    features: ["AC", "Power Steering", "Harman Music System", "Bluetooth", "USB Charging", "Dual Airbags", "ABS"],
  },
  {
    id: 2, name: "Maruti Suzuki Swift VXi", tabname: "Swift-VXi",
    image: "/HatchbackCars/swift1.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Power Windows", "Dual Airbags", "ABS"],
  },
  {
    id: 3, name: "Maruti Suzuki Baleno Zeta", tabname: "Baleno-Zeta",
    image: "/HatchbackCars/baleno.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Android Auto / Apple CarPlay", "Bluetooth", "Rear Camera", "Dual Airbags", "ABS"],
  },
  {
    id: 4, name: "Hyundai i20 Asta", tabname: "i20-Asta",
    image: "/HatchbackCars/i20.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "Touchscreen Infotainment", "Bluetooth", "USB Charging", "Rear Parking Sensors", "Dual Airbags", "ABS"],
  },
  {
    id: 5, name: "Hyundai i10 Nios", tabname: "i10-Nios",
    image: "/HatchbackCars/i10.webp", seater: "5 Seater Car", transmission: "Manual",
    fuel: "Petrol", price12h: 1499, price24h: 1899, category: "Hatchback",
    features: ["AC", "10.25-inch Touchscreen", "Bluetooth", "Wireless Charger", "Rear Camera", "Dual Airbags", "ABS"],
  },



// add new 

  {
    id: 6, name: "Hyundai i20 Sports", tabname: "i20-Sports-Automatic-White",
    image: "/HatchbackCars/hyundai-i20-sportz.webp", seater: "5 Seater Car", transmission: "Automatic",
    fuel: "Petrol", price12h: 1500, price24h: 2000, category: "Hatchback",
    features: ["Sunroof", "AC", "Touchscreen", "Bluetooth", "Wireless Charger", "Rear Camera", "Dual Airbags", "ABS"],
  },


];

const HatchbackCars = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-10">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8 pb-5 border-b border-black/10">
          <div>
            <span className="section-eyebrow block mb-2">Hatchback Fleet</span>
            <h2
              className="text-black leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              {HATCHBACK_CARS.length} Hatchbacks <span className="text-drive-gradient">Available</span>
            </h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HATCHBACK_CARS.map((car, i) => (
            <VehicleCard key={car.id} vehicle={car} type="car" index={i} featured={false} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HatchbackCars;