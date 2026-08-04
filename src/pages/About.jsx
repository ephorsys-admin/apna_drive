import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SEO from "../components/SEO";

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

const TEAM = [
  { initial: "A", name: "Apna Drive Team", role: "Founded in Bhubaneswar" },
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

  return (
    <>
      <SEO
        title="About Apna Drive — Self-Drive Rentals Bhubaneswar"
        description="Learn about Apna Drive, Bhubaneswar's trusted self-drive rental service. We provide safe, well-maintained vehicles, transparent pricing, and 24/7 customer support."
        url="https://rentridecar.com/about"
        canonical="https://rentridecar.com/about"
        keywords="about apna drive, car rental company bhubaneswar, self drive rental services"
      />

      <div className="bg-brand-dark text-slate-100 pt-[var(--nav-height,72px)]">

        {/* ── HERO ── */}
        <div className="border-b border-white/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 items-end">
              <div>
                <span className="section-eyebrow block mb-5">◈ Our Story</span>
                <h1
                  className="text-white leading-none font-bold"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(3.5rem, 8vw, 7rem)",
                    letterSpacing: "0.01em",
                  }}
                >
                  Driving Freedom
                  <br />
                  <span className="text-drive-gradient">Across KIIT</span>
                </h1>
              </div>
              <div>
                <p className="text-slate-300 text-lg leading-relaxed mb-6 font-medium">
                  Apna Drive was built from a simple frustration: renting a vehicle
                  in Bhubaneswar was complicated, expensive, and full of hidden charges.
                </p>
                <p className="text-slate-400 text-base leading-relaxed">
                  We started near KIIT University with a small fleet and a
                  WhatsApp contact. Today we serve students, professionals, and
                  families across Patia, Infocity, Chandrasekharpur, and beyond
                  — all through the same simple WhatsApp-first booking model.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── VALUES ── */}
        <div ref={ref1} className="py-20 sm:py-28 border-b border-white/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <span className="section-eyebrow block mb-10">◈ Our Values</span>

            <div className="divide-y divide-white/10">
              {VALUES.map((v, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView1 ? "visible" : "hidden"}
                  className="group flex items-start gap-8 sm:gap-12 py-8 hover:bg-brand-card/60 transition-all duration-300 px-4 rounded-xl"
                >
                  <span
                    className="text-5xl sm:text-6xl leading-none flex-shrink-0 text-drive-gradient font-bold"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {v.num}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-white font-bold text-xl mb-2 group-hover:text-brand-gold transition-colors duration-200">
                      {v.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-xl font-medium">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── BENTO — Why Choose Us ── */}
        <div ref={ref2} className="py-20 sm:py-28 border-b border-white/10">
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
                  className={`bg-brand-card border border-white/10 p-7 rounded-2xl shadow-brand-card hover:border-brand-cyan/40 transition-all duration-300 ${
                    item.large ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="w-2.5 h-2.5 bg-brand-cyan rounded-full mb-5 shadow-brand-glow" />
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="py-16 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
            <h2
              className="text-white leading-none mb-4 font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "0.01em",
              }}
            >
              Ready to <span className="text-drive-gradient">Ride?</span>
            </h2>
            <p className="text-slate-400 text-sm mb-8 max-w-sm mx-auto font-medium">
              Browse our fleet and book your vehicle via WhatsApp in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/cars" className="btn-primary text-sm py-3.5 px-8 rounded-xl font-bold">
                Explore Fleet Catalog →
              </a>
              <a
                href="https://wa.me/919658041110"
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

