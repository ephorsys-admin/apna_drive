import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SEO from "../components/SEO";
import valuesImg from "../assets/cars/one.avif";
import Comfortsafety from "../components/About/Comfortsafety";
import WhyChooseUsDark from "../components/About/Whychooseusdark";
import BookingSteps from "../components/About/Booking";
import Feedback from "../components/homeLanding/Feedback";

const VALUES = [
  {
    num: "01",
    title: "Transparency First",
    desc: "Every price you see is the price you pay. No surprise charges, no hidden fees — ever.",
  },
  {
    num: "02",
    title: "Safety & Maintenance",
    desc: "Our fleet is serviced regularly, fully insured, and verified before every rental.",
  },
  {
    num: "03",
    title: "Customer Obsession",
    desc: "We respond within minutes on WhatsApp and solve issues before they become problems.",
  },
  {
    num: "04",
    title: "Accessibility",
    desc: "Affordable rates, doorstep delivery, and flexible plans — designed to remove every barrier to renting.",
  },
];

const About = () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const inView1 = useInView(ref1, { once: true, margin: "-80px" });
  const inView2 = useInView(ref2, { once: true, margin: "-80px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
    }),
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <>
      <SEO
        title="About Apna Drive — Self-Drive Rentals Bhubaneswar"
        description="Learn about Apna Drive, Bhubaneswar's trusted self-drive rental service. We provide safe, well-maintained vehicles, transparent pricing, and 24/7 customer support."
        url="https://rentridecar.com/about"
        canonical="https://rentridecar.com/about"
        keywords="about apna drive, car rental company bhubaneswar, self drive rental services"
      />

      <div className="bg-white text-slate-950 pt-[var(--nav-height,72px)]">

     
        <Comfortsafety/>
        <WhyChooseUsDark/>
        <BookingSteps/>

        {/* ── VALUES (with image on right) — fits one screen on desktop ── */}
        <div
          ref={ref1}
          className="lg:min-h-screen flex items-center py-14 sm:py-16 lg:py-10 border-b border-slate-200 bg-[#0A1F1C]"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full">
            <span className="section-eyebrow block mb-6 lg:mb-8">◈ Our Values</span>

            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-14 items-center">

              {/* Left — values list */}
              <div className="divide-y divide-white/10 order-2 lg:order-1">
                {VALUES.map((v, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate={inView1 ? "visible" : "hidden"}
                    className="group flex items-start gap-5 sm:gap-7 py-4 lg:py-5 hover:bg-white/5 transition-all duration-300 px-4 -mx-4 rounded-xl"
                  >
                    <span
                      className="text-3xl sm:text-4xl leading-none flex-shrink-0 text-drive-gradient font-bold"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {v.num}
                    </span>
                    <div className="pt-1">
                      <h3 className="text-white font-bold text-base sm:text-lg mb-1.5 group-hover:text-brand-gold transition-colors duration-200">
                        {v.title}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed max-w-xl font-medium">{v.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right — image with overlay + floating stat card */}
              <motion.div
                variants={fadeRight}
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                className="order-1 lg:order-2"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-brand-card border border-white/10 aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] lg:max-h-[62vh]">
                  <img
                    src={valuesImg}
                    alt="Apna Drive team handing over rental car keys to a customer"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* gradient wash for legibility + brand tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/10 via-transparent to-brand-gold/10 mix-blend-overlay" />

                  {/* caption on the image itself */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white font-bold text-lg leading-tight">
                      Handing over more than keys
                    </p>
                    <p className="text-white/80 text-xs mt-1">
                      Every handover is inspected, verified &amp; on time.
                    </p>
                  </div>
                </div>

                {/* floating stat card, overlapping the image */}
                <div className="relative -mt-8 mx-4 sm:mx-6">
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-brand-card px-6 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-2xl sm:text-3xl font-bold text-drive-gradient leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        100%
                      </p>
                      <p className="text-xs text-gray-600 font-medium mt-1">Verified Fleet</p>
                    </div>
                    <div className="w-px h-10 bg-slate-200" />
                    <div>
                      <p className="text-2xl sm:text-3xl font-bold text-drive-gradient leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        24/7
                      </p>
                      <p className="text-xs text-gray-600 font-medium mt-1">On WhatsApp</p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>

        {/* ── BENTO — Why Choose Us ── */}
        <div ref={ref2} className="py-20 sm:py-28 border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <span className="section-eyebrow block mb-10">◈ Why Choose Apna Drive</span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { title: "No Hidden Charges", desc: "Pricing is final. Fuel is yours, everything else is included.", large: true },
                { title: "WhatsApp Booking", desc: "Zero apps. Zero forms. Book via WhatsApp in under 5 minutes." },
                { title: "Doorstep Delivery", desc: "We come to you — anywhere in KIIT, Patia, Infocity." },
                { title: "Verified Fleet", desc: "Every vehicle is insured, serviced, and cleaned before your rental." },
                { title: "Flexible Slots", desc: "12h or 24h plans. Extend anytime with a quick message." },
                { title: "24/7 Support", desc: "We're always reachable — day or night, via call or WhatsApp.", large: false },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView2 ? "visible" : "hidden"}
                  className={`bg-[#f8fafc] border border-slate-200 p-7 rounded-2xl shadow-brand-card hover:border-brand-cyan/40 transition-all duration-300 ${
                    item.large ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="w-2.5 h-2.5 bg-brand-cyan rounded-full mb-5 shadow-brand-glow" />
                  <h3 className="text-black font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
<Feedback/>
        {/* ── CTA ── */}
        <div className="py-16 sm:py-20  ">
          <div className="max-w-[1400px] mx-auto   text-center">
            <h2
              className="text-black leading-none mb-4 font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "0.01em",
              }}
            >
              Ready to <span className="text-drive-gradient">Ride?</span>
            </h2>
            <p className="text-gray-700 text-sm mb-8 max-w-sm mx-auto font-medium">
              Browse our fleet and book your vehicle via WhatsApp in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/cars" className="btn-primary text-sm py-3.5 px-8 rounded-xl font-bold">
                Explore Fleet Catalog →
              </a>
              <a
                href="https://wa.me/919827474611"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm py-3.5 px-8 max-w-fit mx-auto sm:mx-0 rounded-xl font-bold shadow-lg"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;