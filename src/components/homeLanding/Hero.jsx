import { useEffect, useState } from "react";
import carVideo from "../../assets/car1.mp4";
import { motion } from "framer-motion";
import TypingText from "../../shared/helpers/TypingText";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [show, setShow] = useState(false);
    const [videoLoaded, setVideoLoaded] = useState(false);
const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(t);
  }, []);

    useEffect(() => {
    // Only show content when video is ready
    if (videoLoaded) {
      const t = setTimeout(() => setShow(true), 150);
      return () => clearTimeout(t);
    }
  }, [videoLoaded]);
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-black">
      {/* ===== Background Video ===== */}
      <div className="absolute inset-0 z-0">
           <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoLoaded(true)}
          className="w-full h-full object-cover scale-105 brightness-[1.25] contrast-[1.5]"
        >
          <source src={carVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/65 to-black/90" />
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-8 md:pb-12 flex-grow flex flex-col justify-between">
        <div className="max-w-3xl my-auto">
          {/* ===== Tagline ===== */}
          <div
            style={{
              opacity: show ? 1 : 0,
              transform: show ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s ease-out 0.1s",
            }}
            className="flex items-center gap-2 mb-4"
          >
          </div>

          {/* ===== Headline — Big bold modern typography like screenshot ===== */}
          <h1
            className="font-black tracking-tight leading-[1.05] text-white
                       text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] uppercase"
            style={{
              opacity: show ? 1 : 0,
              transform: show ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.9s ease-out 0.2s",
            }}
          >
            <TypingText
              text="Best Self Drive Car Rental "
              show={show}
              color="white"
            />
            <br />
            <TypingText
              text="in KIIT, Bhubaneswar"
              show={show}
              delay={600}
              color="#eccb2b"
            />
          </h1>

          {/* ===== Description ===== */}
          <p
            className="
              mt-6 
              sm:mt-8 
              max-w-2xl 
              text-gray-300/90
              text-sm sm:text-base
              leading-relaxed
              break-words
            "
          >
            {"Rent Ride Cars offers premium and affordable self drive car rental in KIIT, KIIT Road, KIIT Square, Infocity, Patia and Chandrasekharpur with a wide range of cars for rent including hatchbacks, sedans SUVs, and premium vehicles. If you need a self drive car near KIIT for your daily commute, airport transfers, business travel, weekend getaways or outstation trips, we provide clean, well maintained vehicles at affordable prices with easy online booking and flexible rental plans."
              .split("")
              .map((char, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline",
                    opacity: show ? 1 : 0,
                    filter: show ? "blur(0px)" : "blur(6px)",
                    transition: `all 0.3s ease-out ${0.8 + i * 0.008}s`,
                  }}
                >
                  {char}
                </span>
              ))}
          </p>

          {/* ===== Buttons — EXACT screenshot styles ===== */}
          <div
            style={{
              opacity: show ? 1 : 0,
              transform: show ? "translateY(0)" : "translateY(25px)",
              transition: "all 0.9s ease-out 1.0s",
            }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-start"
          >
            {/* Primary (Gold fill, black text) */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/cars")}
              className="
                w-full sm:w-auto px-8 py-3.5
                rounded-full bg-[#eccb2b]
                text-black text-base sm:text-lg font-bold
                flex items-center justify-center gap-2
                shadow-lg shadow-[#eccb2b]/20
                hover:bg-[#eccb2b]/95
                transition-all duration-300
              "
            >
              <span>Book a Ride</span>
              <span className="text-xl font-light">↗</span>
            </motion.button>

            {/* Secondary (Transparent, white border) */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/contact")}
              className="
                w-full sm:w-auto px-8 py-3.5
                rounded-full border border-white bg-transparent
                text-white text-base sm:text-lg font-bold
                flex items-center justify-center gap-2
                hover:bg-white hover:text-black
                transition-all duration-300
              "
            >
              <span>Contact Us</span>
              <span className="text-xl font-light">↗</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
