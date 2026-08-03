import React, { useState, useEffect } from "react";
import { Calendar, MapPin, ChevronDown, Car, Bike } from "lucide-react";
import { motion } from "framer-motion";

/* ================= VEHICLE CONSTANTS ================= */
const VEHICLE_TYPES = [
  { id: "car-suv", label: "Car - SUV", mode: "car", type: "suv" },
  { id: "car-hatchback", label: "Car - Hatchback", mode: "car", type: "hatchback" },
  { id: "car-sedan", label: "Car - Sedan", mode: "car", type: "sedan" },
  { id: "bike-cruiser", label: "Bike - Cruiser", mode: "bike", type: "cruiser" },
  { id: "bike-commuter", label: "Bike - Commuter", mode: "bike", type: "commuter" },
  { id: "bike-scooter", label: "Bike - Scooter", mode: "bike", type: "scooter" },
];

const VEHICLE_MODELS = {
  car: {
    suv: [
      "Mahindra Thar",
      "Mahindra Scorpio N",
      "Mahindra XUV 500",
      "Maruti Suzuki Brezza",
      "Hyundai Venue",
      "Maruti Suzuki Ertiga"
    ],
    hatchback: [
      "Tata Tiago",
      "Maruti Suzuki Swift",
      "Maruti Suzuki Baleno",
      "Hyundai i20 Asta",
      "Hyundai i10 Nios",
      "Hyundai Exter",
      "Maruti Suzuki WagonR"
    ],
    sedan: [
      "Maruti Suzuki Fronx"
    ]
  },
  bike: {
    cruiser: [
      "Royal Enfield Classic 350",
      "Royal Enfield Meteor 350"
    ],
    commuter: [
      "Bajaj Pulsar 150",
      "Bajaj Pulsar 220F"
    ],
    scooter: [
      "TVS Jupiter 125"
    ]
  }
};

const LOCATIONS = [
  "KIIT University",
  "Patia",
  "Infocity",
  "Chandrasekharpur",
  "Bhubaneswar Airport",
  "Bhubaneswar Railway Station"
];

export default function BookingBar() {
  const [selectedTypeObj, setSelectedTypeObj] = useState(VEHICLE_TYPES[0]);
  const [models, setModels] = useState(VEHICLE_MODELS.car.suv);
  const [selectedModel, setSelectedModel] = useState(VEHICLE_MODELS.car.suv[0]);
  const [pickupLocation, setPickupLocation] = useState(LOCATIONS[0]);
  const [dropoffLocation, setDropoffLocation] = useState(LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  // Update models list when Type changes
  useEffect(() => {
    const list = VEHICLE_MODELS[selectedTypeObj.mode]?.[selectedTypeObj.type] || [];
    setModels(list);
    setSelectedModel(list[0] || "");
  }, [selectedTypeObj]);

  const handleTypeChange = (e) => {
    const selectedId = e.target.value;
    const foundObj = VEHICLE_TYPES.find((t) => t.id === selectedId);
    if (foundObj) {
      setSelectedTypeObj(foundObj);
    }
  };

  const handleBookNow = (e) => {
    e.preventDefault();

    if (!pickupDate || !returnDate) {
      alert("Please select both Pickup and Return dates.");
      return;
    }

    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    if (end < start) {
      alert("Return Date cannot be before Pickup Date.");
      return;
    }

    const phoneNumber = "919658041110";
    
    // Format dates for display
    const formattedPickup = new Date(pickupDate).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const formattedReturn = new Date(returnDate).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const message = `Hello Apna Drive! I'd like to book a rental ride.

Booking Details:
• Transport Mode: ${selectedTypeObj.mode.toUpperCase()}
• Category: ${selectedTypeObj.label}
• Model: ${selectedModel}
• Pickup Location: ${pickupLocation}
• Drop-off Location: ${dropoffLocation}
• Pickup Date: ${formattedPickup}
• Return Date: ${formattedReturn}

Please confirm availability and sharing pricing/security details. thank you!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <section className="relative w-full bg-black py-16 px-4">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#eccb2b]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#eccb2b] uppercase mb-2 block font-sans">
          Rent Now
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white uppercase tracking-wide mb-12">
          Book Auto Rental
        </h2>

        {/* CONTAINER BAR */}
        <form
          onSubmit={handleBookNow}
          className="
            w-full
            bg-[#121212]/95
            border border-white/10
            rounded-2xl lg:rounded-full
            p-4
            lg:p-2.5
            shadow-2xl
            grid
            grid-cols-1
            lg:grid-cols-[1.05fr_1.05fr_1.25fr_0.95fr_0.95fr_1.15fr]
            items-center
            gap-3
            lg:gap-0
          "
        >
          {/* FIELD 1: TRANSPORT TYPE */}
          <div className="w-full px-4 lg:px-5 flex flex-col text-left lg:border-r lg:border-white/10">
            <label className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mb-1 flex items-center gap-1.5 whitespace-nowrap">
              {selectedTypeObj.mode === "car" ? (
                <Car className="w-3 h-3 text-[#eccb2b] shrink-0" />
              ) : (
                <Bike className="w-3 h-3 text-[#eccb2b] shrink-0" />
              )}
              Cat. / Type
            </label>
        
            <div className="relative flex items-center">
              <select
                value={selectedTypeObj.id}
                onChange={handleTypeChange}
                className="
                  w-full
                  bg-transparent
                  text-white
                  font-bold
                  text-sm
                  outline-none
                  appearance-none
                  cursor-pointer
                  pr-6
                  py-1
                  truncate
                "
              >
                {VEHICLE_TYPES.map((t) => (
                  <option
                    key={t.id}
                    value={t.id}
                    className="bg-[#121212] text-white"
                  >
                    {t.label}
                  </option>
                ))}
              </select>
        
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-0 pointer-events-none shrink-0" />
            </div>
          </div>
        
          {/* FIELD 2: VEHICLE MODEL */}
          <div className="w-full px-4 lg:px-5 flex flex-col text-left lg:border-r lg:border-white/10">
            <label className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mb-1 whitespace-nowrap">
              Choose Model
            </label>
        
            <div className="relative flex items-center">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="
                  w-full
                  bg-transparent
                  text-white
                  font-bold
                  text-sm
                  outline-none
                  appearance-none
                  cursor-pointer
                  pr-6
                  py-1
                  truncate
                "
              >
                {models.map((m) => (
                  <option
                    key={m}
                    value={m}
                    className="bg-[#121212] text-white"
                  >
                    {m}
                  </option>
                ))}
              </select>
        
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-0 pointer-events-none shrink-0" />
            </div>
          </div>
        
          {/* FIELD 3: PICKUP LOCATION */}
          <div className="w-full px-4 lg:px-5 flex flex-col text-left lg:border-r lg:border-white/10">
            <label className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mb-1 flex items-center gap-1 whitespace-nowrap">
              <MapPin className="w-3 h-3 text-[#eccb2b] shrink-0" />
              Pickup Location
            </label>
        
            <div className="relative flex items-center">
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="
                  w-full
                  bg-transparent
                  text-white
                  font-bold
                  text-sm
                  outline-none
                  appearance-none
                  cursor-pointer
                  pr-6
                  py-1
                  truncate
                "
              >
                {LOCATIONS.map((loc) => (
                  <option
                    key={loc}
                    value={loc}
                    className="bg-[#121212] text-white"
                  >
                    {loc}
                  </option>
                ))}
              </select>
        
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-0 pointer-events-none shrink-0" />
            </div>
          </div>
        
          {/* FIELD 4: PICKUP DATE */}
          <div className="w-full px-4 lg:px-5 flex flex-col text-left lg:border-r lg:border-white/10">
            <label className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mb-1 flex items-center gap-1 whitespace-nowrap">
              <Calendar className="w-3 h-3 text-[#eccb2b] shrink-0" />
              Pick Up Date
            </label>
        
            <input
              type="date"
              value={pickupDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setPickupDate(e.target.value)}
              className="
                bg-transparent
                text-white
                font-bold
                text-xs
                sm:text-sm
                outline-none
                w-full
                py-1
                cursor-pointer
                [color-scheme:dark]
              "
            />
          </div>
        
          {/* FIELD 5: RETURN DATE */}
          <div className="w-full px-4 lg:px-5 flex flex-col text-left lg:border-r lg:border-white/10">
            <label className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mb-1 flex items-center gap-1 whitespace-nowrap">
              <Calendar className="w-3 h-3 text-[#eccb2b] shrink-0" />
              Return Date
            </label>
        
            <input
              type="date"
              value={returnDate}
              min={pickupDate || new Date().toISOString().split("T")[0]}
              onChange={(e) => setReturnDate(e.target.value)}
              className="
                bg-transparent
                text-white
                font-bold
                text-xs
                sm:text-sm
                outline-none
                w-full
                py-1
                cursor-pointer
                [color-scheme:dark]
              "
            />
          </div>
        
          {/* FIELD 6: SUBMIT BUTTON */}
          <div className="w-full px-3 lg:px-4 flex items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="
                w-full
                bg-[#eccb2b]
                text-black
                font-extrabold
                text-sm
                uppercase
                px-6
                py-3.5
                rounded-xl
                lg:rounded-full
                hover:bg-white
                hover:text-black
                transition-colors
                duration-300
                shadow-lg
                shadow-[#eccb2b]/20
                whitespace-nowrap
              "
            >
              Rent Now
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  );
}
