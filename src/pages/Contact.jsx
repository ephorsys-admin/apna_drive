import React, { useState, useRef, useEffect } from "react";
import SEO from "../components/SEO";
import { Phone, MapPin, MessageCircle, Clock, ChevronDown, Send } from "lucide-react";
import { motion } from "framer-motion";
import { carModels } from "../components/Contact/carData";

const CONTACT_INFO = [
  {
    icon: <Phone size={16} />,
    label: "Phone / WhatsApp",
    value: "+91 9658041110",
    href: "tel:+919658041110",
  },
  {
    icon: <MapPin size={16} />,
    label: "Location",
    value: "KIIT Square, KIIT Rd, Patia, Bhubaneswar, Odisha 751024",
    href: "https://maps.google.com/?q=KIIT+Square+Bhubaneswar",
  },
  {
    icon: <Clock size={16} />,
    label: "Operating Hours",
    value: "Monday – Sunday, 7:00 AM – 9:00 PM",
    href: null,
  },
];

const DURATIONS = ["12 Hours", "24 Hours", "Weekend (48h)", "Custom — I'll explain below"];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    selectedCar: "",
    rentalDuration: "",
    message: "",
  });
  const [isCarOpen, setIsCarOpen] = useState(false);
  const [isDurOpen, setIsDurOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const carRef = useRef(null);
  const durRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (carRef.current && !carRef.current.contains(e.target)) setIsCarOpen(false);
      if (durRef.current && !durRef.current.contains(e.target)) setIsDurOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "selectedCar" ? { rentalDuration: "" } : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedCarDetails = carModels?.find((c) => c.name === formData.selectedCar);
    const priceInfo = selectedCarDetails
      ? formData.rentalDuration === "12 Hours"
        ? `Price: ${selectedCarDetails.price12}`
        : formData.rentalDuration === "24 Hours"
        ? `Price: ${selectedCarDetails.price24}`
        : ""
      : "";

    const message = `*NEW BOOKING INQUIRY — Apna Drive*

*Customer:* ${formData.fullname}
*Phone:* ${formData.phone}

*Vehicle:* ${formData.selectedCar || "Not specified"}
*Duration:* ${formData.rentalDuration || "Not specified"}
${priceInfo ? `*${priceInfo}*` : ""}

*Notes:* ${formData.message || "None"}

— Sent from apnadrive.com`.trim();

    window.open(
      `https://wa.me/919658041110?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ fullname: "", phone: "", selectedCar: "", rentalDuration: "", message: "" });
    }, 3000);
  };

  const inputClass =
    "w-full bg-brand-dark border border-white/10 focus:border-brand-cyan outline-none px-4 py-3 text-sm text-white placeholder:text-slate-400 rounded-xl transition-colors duration-200";

  return (
    <>
      <SEO
        title="Contact Us — Apna Drive Self-Drive Rentals Bhubaneswar"
        description="Contact Apna Drive to book your self-drive vehicle in Bhubaneswar. Quick WhatsApp booking, call support, and a simple inquiry form."
        url="https://rentridecar.com/contact"
        canonical="https://rentridecar.com/contact"
        keywords="contact apna drive, car rental support bhubaneswar, book car rental, self drive rental contact"
      />

      <div className="bg-brand-dark text-slate-100 min-h-screen pt-[var(--nav-height,72px)]">

        {/* ── HERO ── */}
        <div className="border-b border-white/10 py-14 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <span className="section-eyebrow block mb-4">◈ Get In Touch</span>
            <h1
              className="text-white leading-none mb-4 font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3rem, 7vw, 6rem)",
                letterSpacing: "0.01em",
              }}
            >
              Book Your Rental
              <br />
              <span className="text-drive-gradient">In Minutes</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-lg font-medium">
              Fill in the form below and we'll send you straight to WhatsApp with
              your booking details pre-filled. No emails, no hold music.
            </p>
          </div>
        </div>

        {/* ── BENTO LAYOUT ── */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">

          {/* ── LEFT: Contact Info ── */}
          <div className="space-y-4">
            {/* WhatsApp CTA */}
            <div className="bg-brand-card border border-white/10 p-6 rounded-2xl shadow-brand-card">
              <h2
                className="text-white text-2xl mb-3 font-bold"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
              >
                Fastest Way to Book
              </h2>
              <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                Message us on WhatsApp — we respond in under 5 minutes.
              </p>
              <a
                href="https://wa.me/919658041110?text=Hi%2C%20I'd%20like%20to%20rent%20a%20vehicle."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm py-3.5 rounded-xl font-bold shadow-md"
              >
                <MessageCircle size={16} />
                Open WhatsApp Chat
              </a>
            </div>

            {/* Contact details */}
            <div className="bg-brand-card border border-white/10 rounded-2xl shadow-brand-card divide-y divide-white/10 overflow-hidden">
              {CONTACT_INFO.map((item, i) => (
                <div key={i} className="p-5">
                  <div className="flex items-center gap-2 text-brand-cyan mb-2">
                    {item.icon}
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold">
                      {item.label}
                    </span>
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-slate-200 text-sm hover:text-brand-gold transition-colors font-medium"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-300 text-sm font-medium">{item.value}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="bg-brand-card border border-white/10 rounded-2xl overflow-hidden shadow-brand-card">
              <iframe
                title="Apna Drive location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.3488893407393!2d85.81618!3d20.35222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19092da5c3c9c9%3A0x1a4d5e4c9e9e9e9e!2sKIIT%20Square%2C%20Bhubaneswar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0, display: "block", filter: "grayscale(1) invert(0.85) contrast(1.1)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ── RIGHT: BOOKING FORM ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-brand-card border border-white/10 p-7 sm:p-10 rounded-2xl shadow-brand-card"
          >
            <h2
              className="text-white text-3xl mb-1 font-bold"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
            >
              Booking Inquiry
            </h2>
            <p className="text-slate-400 text-xs font-mono mb-8 font-medium">
              Submitting this form opens WhatsApp with your details pre-filled.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2 font-semibold">
                    Full Name *
                  </label>
                  <input
                    name="fullname"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.fullname}
                    onChange={handleChange}
                    className={inputClass}
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2 font-semibold">
                    Phone Number *
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  />
                </div>
              </div>

              {/* Car dropdown */}
              <div ref={carRef} className="relative">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2 font-semibold">
                  Select Vehicle
                </label>
                <button
                  type="button"
                  onClick={() => { setIsCarOpen(!isCarOpen); setIsDurOpen(false); }}
                  className="w-full flex items-center justify-between bg-brand-dark border border-white/10 hover:border-brand-cyan/40 px-4 py-3 text-sm rounded-xl transition-all duration-200 text-left"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className={formData.selectedCar ? "text-white font-medium" : "text-slate-400"}>
                    {formData.selectedCar || "Choose a vehicle…"}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-transform duration-200 ${isCarOpen ? "rotate-180 text-brand-cyan" : ""}`}
                  />
                </button>
                {isCarOpen && (
                  <div
                    className="absolute top-full left-0 right-0 z-20 bg-brand-card border border-white/10 rounded-xl mt-1.5 max-h-56 overflow-y-auto shadow-brand-card"
                  >
                    {carModels?.map((car, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setFormData((p) => ({ ...p, selectedCar: car.name, rentalDuration: "" }));
                          setIsCarOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${
                          formData.selectedCar === car.name ? "text-brand-gold font-bold" : "text-slate-300 font-medium"
                        }`}
                      >
                        {car.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Duration dropdown */}
              <div ref={durRef} className="relative">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2 font-semibold">
                  Rental Duration
                </label>
                <button
                  type="button"
                  onClick={() => { setIsDurOpen(!isDurOpen); setIsCarOpen(false); }}
                  className="w-full flex items-center justify-between bg-brand-dark border border-white/10 hover:border-brand-cyan/40 px-4 py-3 text-sm rounded-xl transition-all duration-200 text-left"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className={formData.rentalDuration ? "text-white font-medium" : "text-slate-400"}>
                    {formData.rentalDuration || "Select duration…"}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-transform duration-200 ${isDurOpen ? "rotate-180 text-brand-cyan" : ""}`}
                  />
                </button>
                {isDurOpen && (
                  <div className="absolute top-full left-0 right-0 z-20 bg-brand-card border border-white/10 rounded-xl mt-1.5 shadow-brand-card">
                    {DURATIONS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setFormData((p) => ({ ...p, rentalDuration: d }));
                          setIsDurOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${
                          formData.rentalDuration === d ? "text-brand-gold font-bold" : "text-slate-300 font-medium"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2 font-semibold">
                  Additional Notes
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Pickup address, date, specific requirements…"
                  value={formData.message}
                  onChange={handleChange}
                  className={inputClass + " resize-none"}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="btn-whatsapp w-full text-sm py-4 flex items-center gap-2 justify-center rounded-xl font-bold shadow-lg"
                id="contact-submit-btn"
              >
                {submitted ? (
                  <>
                    <span>✓</span> Sent! Opening WhatsApp…
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Booking Request via WhatsApp
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;