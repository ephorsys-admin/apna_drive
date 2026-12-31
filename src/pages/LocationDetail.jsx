import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Minus, 
  ArrowRight, 
  MessageCircle,
  PhoneCall,
  Navigation
} from "lucide-react";
import { getLocationBySlug, LOCATIONS_DATA } from "../data/locationData";
import SEO from "../components/SEO";

const LocationDetail = ({ isBest = false }) => {
  const { slug } = useParams();
  const location = getLocationBySlug(slug);
  const [openFaq, setOpenFaq] = useState(null);

  if (!location) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-brand-dark text-black">
        <div className="text-center p-8">
          <h2 className="text-3xl font-bold font-display">Location Not Found</h2>
          <p className="mt-2 text-slate-600">The location you are looking for is currently unavailable.</p>
          <Link to="/" className="mt-4 btn-primary inline-block">Return to Home</Link>
        </div>
      </div>
    );
  }

  const pagePrefix = isBest ? "Best " : "";
  const routePrefix = isBest ? "/best-car-rental" : "/car-rental";

  const whatsappMessage = encodeURIComponent(
    `Hi Apna Drive! I am looking for ${isBest ? "the best " : "a "}self-drive car rental near ${location.name}, Bhubaneswar.`
  );

  return (
    <>
      <SEO
        title={`${pagePrefix}${location.title} | Apna Drive Bhubaneswar`}
        description={
          isBest
            ? `Looking for the best self-drive car rental in ${location.name}? ${location.metaDescription}`
            : location.metaDescription
        }
        url={`https://apnadrive.com${routePrefix}/${location.slug}`}
        canonical={`https://apnadrive.com${routePrefix}/${location.slug}`}
        keywords={`${isBest ? `best self drive car rental ${location.name.toLowerCase()}, best car rental ${location.name.toLowerCase()} bhubaneswar, ` : ""}car rental ${location.name.toLowerCase()}, self drive car rental ${location.name.toLowerCase()}, rent car in ${location.name.toLowerCase()} bhubaneswar`}
      />

      <div className="bg-brand-dark min-h-screen text-slate-900 pt-[var(--nav-height,72px)]">
        
        {/* ============================================================
           1. HERO BANNER — Light / Neutral Website Styling
           ============================================================ */}
        <section className="bg-slate-50 border-b border-slate-200 py-12 sm:py-16 relative overflow-hidden text-slate-900">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="max-w-3xl">
              <span className="section-eyebrow block mb-3">
                ◈ {location.name} • Bhubaneswar Service Zone
              </span>

              <h1
                className="text-black font-bold leading-none mb-4"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.8rem, 6vw, 5rem)",
                  letterSpacing: "0.01em",
                }}
              >
                {pagePrefix}Self Drive Car Rental In <span className="text-drive-gradient">{location.name}</span>
              </h1>

              <p
                className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium mb-8 max-w-2xl"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {location.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/9827474611?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-sm sm:text-base py-3.5 px-7 rounded-xl shadow-lg hover:scale-105 transition-all max-w-fit"
                >
                  <MessageCircle size={18} />
                  Book Now on WhatsApp
                </a>

                <a
                  href="tel:9827474611"
                  className="inline-flex items-center gap-2 bg-white text-slate-800 font-bold text-sm py-3.5 px-6 rounded-xl border border-black-300 shadow-sm transition-all hover:scale-105 transition-all max-w-fit"
                >
                  <PhoneCall size={16} className="text-brand-gold " />
                  Call: +91 98274 74611
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
           2. QUICK HIGHLIGHTS STRIP
           ============================================================ */}
        <section className="bg-white border-b border-slate-200 py-5">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {location.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
           3. LOCATION OVERVIEW & WHY RENT HERE
           ============================================================ */}
        <section className="py-14 sm:py-18 bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              <div className="lg:col-span-7">
                <span className="section-eyebrow block mb-3">Local Area Guide</span>
                <h2
                  className="text-slate-900 font-bold mb-5"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(2.2rem, 4vw, 3.6rem)",
                  }}
                >
                  Why Rent a Self Drive Car in <span className="text-drive-gradient">{location.name}</span> ?
                </h2>

                <p
                  className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-medium"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {location.overview}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-2 text-brand-gold font-bold mb-1 text-sm">
                      <Clock size={16} /> 12h & 24h Slots
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Pick standard 12-hour slots for fast local errands or 24-hour full day packages.</p>
                  </div>

                  <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold mb-1 text-sm">
                      <ShieldCheck size={16} /> Zero Deposit Delays
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Immediate digital deposit return right after vehicle inspection upon return.</p>
                  </div>
                </div>
              </div>

              {/* Right Box - Nearby Spots */}
              <div className="lg:col-span-5 bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-4 mb-4">
                  <Navigation size={18} className="text-red-500" />
                  <h3 className="text-xs font-mono font-black text-slate-900 uppercase tracking-widest">
                    Popular Spots Near {location.name}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {location.nearbySpots.map((spot, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200/80 font-bold">
                      <MapPin size={14} className="text-brand-gold flex-shrink-0" />
                      <span>{spot}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* ============================================================
           4. POPULAR CAR FLEET AT THIS LOCATION
           ============================================================ */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="section-eyebrow mb-3 block">Available Fleet</span>
              <h2
                className="text-slate-900 font-bold"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                }}
              >
                {isBest ? "Best" : "Top"} Self Drive Cars in <span className="text-drive-gradient">{location.name}</span>
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 font-medium">
                Sanitized, fuel-ready cars available with instant doorstep delivery in {location.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {location.recommendedCars.map((car, idx) => {
                const carMsg = encodeURIComponent(
                  `Hi Apna Drive! I want to book ${car.name} at ${location.name}, Bhubaneswar.`
                );

                return (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white border border-slate-300 text-slate-800 px-2.5 py-1 rounded-md">
                          {car.type}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          Available
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 mb-1">{car.name}</h3>
                      <p className="text-xs text-slate-500 mb-4 font-mono">{car.specs}</p>

                      <div className="bg-white border border-slate-200 rounded-xl p-3 mb-5 grid grid-cols-2 gap-2 text-center">
                        <div>
                          <span className="block text-[10px] uppercase text-slate-400 font-bold">12 Hours</span>
                          <span className="text-sm font-bold text-slate-900">{car.price12}</span>
                        </div>
                        <div className="border-l border-slate-200 pl-2">
                          <span className="block text-[10px] uppercase text-slate-400 font-bold">24 Hours</span>
                          <span className="text-sm font-bold text-brand-gold">{car.price24}</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/9827474611?text=${carMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 w-full"
                    >
                      <MessageCircle size={14} />
                      Book {car.name}
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-10">
              <Link to="/cars" className="btn-primary py-3.5 px-7 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2">
                <span>View Full Fleet</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           5. LOCATION SPECIFIC FAQS
           ============================================================ */}
        <section className="py-14 sm:py-18 bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto">
              <div className="mb-8 text-center">
                <span className="section-eyebrow block mb-2">Location FAQs</span>
                <h2
                  className="text-slate-900 font-bold"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  }}
                >
                  Car Rental FAQs — <span className="text-drive-gradient">{location.name}</span>
                </h2>
              </div>

              <div className="space-y-3.5">
                {location.faqs.map((faq, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-bold text-slate-900 hover:text-brand-gold transition-colors text-sm sm:text-base"
                    >
                      <span className="pr-4">{faq.q}</span>
                      <span className="text-slate-400 flex-shrink-0">
                        {openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-slate-600 border-t border-slate-100 font-medium leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
           6. EXPLORE OTHER LOCATIONS GRID (CROSS NAVIGATION)
           ============================================================ */}
        <section className="py-14 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="mb-6">
              <span className="section-eyebrow block mb-2">Other Service Zones</span>
              <h2 className="text-slate-900 font-bold text-2xl sm:text-3xl font-display">
                Explore More Car Rental Locations in <span className="text-drive-gradient">Bhubaneswar</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {LOCATIONS_DATA.filter((loc) => loc.slug !== location.slug).map((loc) => (
                <Link
                  key={loc.slug}
                  to={`${routePrefix}/${loc.slug}`}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-center text-xs font-bold hover:bg-slate-900 hover:text-brand-gold hover:border-slate-900 transition-all duration-200 shadow-sm"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default LocationDetail;
