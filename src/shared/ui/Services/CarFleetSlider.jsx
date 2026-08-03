import { useEffect, useRef, useState, memo, forwardRef } from "react";
import TypingText from "../../helpers/TypingText";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Users, Fuel, Cog } from "lucide-react";

const cars = [
  {
    id: 1,
    name: "TATA Tiago",
    brand: "TATA",
    model: "Tiago",
    type: "Petrol",
    transmission: "Manual",
    seater: 5,
    price12h: 1399,
    price24h: 1799,
    image: "/HatchbackCars/tiago.webp",
    category: "car",
  },
  {
    id: 2,
    name: "Maruti Suzuki Swift",
    brand: "Maruti Suzuki",
    model: "Swift",
    type: "Petrol",
    transmission: "Manual",
    seater: 5,
    price12h: 1499,
    price24h: 1899,
    image: "/HatchbackCars/swift1.webp",
    category: "car",
  },
  {
    id: 3,
    name: "Maruti Suzuki Brezza",
    brand: "Maruti Suzuki",
    model: "Brezza",
    type: "Petrol",
    transmission: "Manual",
    seater: 5,
    price12h: 1899,
    price24h: 2399,
    image: "/SUVCars/brezza.webp",
    category: "car",
  },
  {
    id: 4,
    name: "Kia Carens Clavis",
    brand: "Kia",
    model: "Carens Clavis",
    type: "Petrol",
    transmission: "Automatic",
    seater: 7,
    price12h: 2699,
    price24h: 3299,
    image: "/SedanCars/clavis.webp",
    category: "car",
  },
  {
    id: 5,
    name: "Fronx (Red)",
    brand: "Maruti Suzuki",
    model: "Fronx (Red)",
    type: "Petrol",
    transmission: "Automatic",
    seater: 5,
    price12h: 1599,
    price24h: 1999,
    image: "/SUVCars/1.webp",
    category: "car",
  },
  {
    id: 6,
    name: "Baleno (White/Blue)",
    brand: "Maruti Suzuki",
    model: "Baleno",
    type: "Petrol",
    transmission: "Manual",
    seater: 5,
    price12h: 1499,
    price24h: 1799,
    image: "/HatchbackCars/baleno.webp",
    category: "car",
  },
  {
    id: 7,
    name: "Venue (Black/White)",
    brand: "Hyundai",
    model: "Venue",
    type: "Petrol",
    transmission: "Automatic",
    seater: 5,
    price12h: 1799,
    price24h: 2399,
    image: "/SUVCars/venue.webp",
    category: "car",
  },
  {
    id: 8,
    name: "Fronx (White/Blue)",
    brand: "Maruti Suzuki",
    model: "Fronx",
    type: "Petrol",
    transmission: "Manual",
    seater: 5,
    price12h: 1499,
    price24h: 1799,
    image: "/SUVCars/fronx.webp",
    category: "car",
  },
  {
    id: 9,
    name: "Hyundai i20 (White)",
    brand: "Hyundai",
    model: "i20 (White)",
    type: "Petrol",
    transmission: "Manual",
    seater: 5,
    price12h: 1499,
    price24h: 1799,
    image: "/HatchbackCars/i20.webp",
    category: "car",
  },
  {
    id: 10,
    name: "Bajaj pulser 150",
    brand: "Bajaj",
    model: "Pulsar 150",
    type: "Petrol",
    transmission: "Manual",
    seater: 2,
    price12h: 699,
    price24h: 999,
    image: "/Bikes/pulsar150.webp",
    category: "bike",
  },
  {
    id: 11,
    name: "Jupiter 125",
    brand: "TVS",
    model: "Jupiter 125",
    type: "Petrol",
    transmission: "Automatic",
    seater: 2,
    price12h: 699,
    price24h: 999,
    image: "/Bikes/jupiter.webp",
    category: "bike",
  },
];

const MemoTypingText = memo(TypingText);

export default function CarFleetSlider() {
  const sliderRef = useRef(null);
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const [stepWidth, setStepWidth] = useState(380);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (cardRef.current) {
      setStepWidth(cardRef.current.offsetWidth + 24); // card width + gap
    }
  }, [cardRef.current]);

  useEffect(() => {
    if (!isAutoScroll) return;

    const interval = setInterval(() => {
      if (!sliderRef.current) return;

      const container = sliderRef.current;
      const cardWidth =
        cardRef.current?.offsetWidth +
        parseInt(getComputedStyle(container).gap || 24);

      const maxScroll = container.scrollWidth - container.clientWidth;

      setScrollPosition((prev) =>
        prev + cardWidth >= maxScroll ? 0 : prev + cardWidth,
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isAutoScroll]);

  useEffect(() => {
    sliderRef.current?.scrollTo({
      left: scrollPosition,
      behavior: "smooth",
    });
  }, [scrollPosition]);

  return (
    <section className="relative w-full overflow-hidden bg-black py-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2"
          >
            <div className="inline-flex items-center gap-3 ">
              {/* Premium Animated Icon */}
              <div className="relative">
                <svg className="w-8 h-8" viewBox="0 0 100 100">
                  <defs>
                    <linearGradient
                      id="redGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        style={{ stopColor: "#eccb2b", stopOpacity: 1 }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "#eccb2b", stopOpacity: 1 }}
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M50,15 L55,45 L85,50 L55,55 L50,85 L45,55 L15,50 L45,45 Z"
                    fill="url(#redGradient)"
                  />
                </svg>
              </div>
              <span className="text-[#eccb2b] text-sm font-bold tracking-[0.3em] uppercase animate-fade-in">
                Premium Fleet
              </span>
            </div>
          </motion.div>
          <h2 className="text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-bold leading-tight">
            <MemoTypingText
              text="Our Top Rented Cars"
              show={isVisible}
              speed={30}
              color="#ffffff"
            />
          </h2>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsAutoScroll(false)}
          onMouseLeave={() => setIsAutoScroll(true)}
        >
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-4 sm:px-[7.5%]"
          >
            {cars.map((car, index) => (
              <CarCard
                key={car.id}
                car={car}
                navigate={navigate}
                ref={index === 0 ? cardRef : null}
              />
            ))}

            {/* Spacer so Jupiter fully scrolls into view */}
            <div className="flex-shrink-0 w-4 sm:w-[7.5%]" />
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-3">
          {cars.map((_, i) => (
            <button
              key={i}
              onClick={() => setScrollPosition(i * stepWidth)}
              className={`h-2 rounded-full transition-all duration-500 ${
                Math.round(scrollPosition / stepWidth) === i
                  ? "bg-white w-12 shadow-lg "
                  : "bg-gray-700 w-2 hover:bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>

      <style>{`
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`}</style>
    </section>
  );
}

const CarCard = memo(
  forwardRef(function CarCard({ car, navigate }, ref) {
    const [showSidebar, setShowSidebar] = useState(false);
    const [priceMode, setPriceMode] = useState("12h"); // "12h" or "24h"

    const handleBookNow = () => {
      // Navigate to /bike for bikes, /cars for cars
      if (car.category === "bike") {
        navigate("/bike");
      } else {
        navigate("/cars");
      }
    };

    return (
      <div
        ref={ref}
        className="relative w-[85vw] sm:w-[380px] md:w-[420px] aspect-[1.7/1] flex-shrink-0 snap-center rounded-2xl overflow-hidden border border-gray-800/60 bg-[#121212] group shadow-xl transition-all duration-305 cursor-pointer"
        onMouseEnter={() => setShowSidebar(true)}
        onMouseLeave={() => setShowSidebar(false)}
        onClick={() => setShowSidebar((prev) => !prev)}
      >
        {/* Car Image Overlay */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-950">
          <img
            src={car.image}
            alt={car.name}
            loading="lazy"
            className={`h-full w-full object-cover transition-all duration-500 will-change-transform ${
              showSidebar ? "scale-105 brightness-50" : "group-hover:scale-105"
            }`}
          />
          {/* Subtle gradient overlay at the bottom and top left */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />
        </div>

        {/* Brand & Model Name on Left Top */}
        <div className="absolute top-4 left-4 z-10 flex flex-col pointer-events-none select-none">
          <span className="text-[10px] sm:text-xs font-black text-[#eccb2b] uppercase tracking-[0.2em] drop-shadow-md">
            {car.brand}
          </span>
          <h3 className="text-sm sm:text-lg md:text-xl font-extrabold text-white uppercase tracking-wide drop-shadow-lg leading-tight mt-0.5">
            {car.model}
          </h3>
        </div>

        {/* Details Sidebar arising from Right Side */}
        <div
          onClick={(e) => e.stopPropagation()} // Prevent closing/navigating when clicking inside sidebar
          className={`absolute right-0 top-0 bottom-0 w-32 sm:w-36 bg-black/85 backdrop-blur-md border-l border-white/10 p-3 flex flex-col justify-between items-center z-20 transition-transform duration-300 ease-out select-none ${
            showSidebar ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header/Spec Avatars */}
          <div className="w-full space-y-3 mt-1">
            {/* Specs Header */}
            <div className="text-center border-b border-white/5 pb-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                Specifications
              </span>
            </div>

            {/* Spec 1: Seater */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#eccb2b]">
                <Users className="w-3.5 h-3.5" />
              </div>
              <span className="text-[9px] text-gray-300 font-semibold mt-1">
                {car.seater} Seats
              </span>
            </div>

            {/* Spec 2: Fuel */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#eccb2b]">
                <Fuel className="w-3.5 h-3.5" />
              </div>
              <span className="text-[9px] text-[#eccb2b] font-bold uppercase tracking-wider mt-1">
                {car.type}
              </span>
            </div>

            {/* Spec 3: Transmission */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#eccb2b]">
                <Cog className="w-3.5 h-3.5" />
              </div>
              <span className="text-[9px] text-gray-300 font-bold uppercase tracking-wider mt-1">
                {car.transmission}
              </span>
            </div>
          </div>

          {/* Pricing & Booking Action */}
          <div className="w-full space-y-2 mt-4">
            {/* 12h/24h toggle */}
            <div className="flex bg-white/5 border border-white/10 rounded-full p-0.5 w-full text-center">
              <button
                onClick={() => setPriceMode("12h")}
                className={`flex-1 text-[9px] uppercase font-black py-1 px-1 rounded-full transition-all duration-200 ${
                  priceMode === "12h"
                    ? "bg-[#eccb2b] text-black"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                12h
              </button>
              <button
                onClick={() => setPriceMode("24h")}
                className={`flex-1 text-[9px] uppercase font-black py-1 px-1 rounded-full transition-all duration-200 ${
                  priceMode === "24h"
                    ? "bg-[#eccb2b] text-black"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                24h
              </button>
            </div>

            {/* Selected Pricing */}
            <div className="text-center py-0.5">
              <span className="text-[8px] text-gray-400 block font-bold uppercase tracking-wider">
                Price
              </span>
              <span className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                ₹{priceMode === "12h" ? car.price12h : car.price24h}
              </span>
            </div>

            {/* Redirect / Info Button */}
            <button
              onClick={handleBookNow}
              className="w-full bg-[#eccb2b] hover:bg-white text-black font-extrabold text-[10px] uppercase py-2 px-2 rounded-lg transition-all duration-300 shadow-md shadow-[#eccb2b]/10"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    );
  }),
);