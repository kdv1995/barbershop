"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Scissors, CheckCircle, Calendar, Clock, ChevronRight, User, Mail, Phone, ArrowUpRight } from "lucide-react";
import { saveLead, recordPageView, seedDummyData } from "@/lib/storage";

const services = [
  {
    id: "haircut",
    name: "Nano Fade",
    price: "$45",
    duration: "45 mins",
    desc: "Precision fade using the latest styling techniques.",
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "beard",
    name: "Neon Edge Trim",
    price: "$25",
    duration: "30 mins",
    desc: "Perfectly sharp beard contouring & styling.",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "premium",
    name: "The Banaan Special",
    price: "$70",
    duration: "75 mins",
    desc: "Full premium haircut, beard sculpting, and facial care.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f01222473?q=80&w=2670&auto=format&fit=crop"
  }
];

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 300]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0].name,
    date: "",
    time: ""
  });
  const [bookingStatus, setBookingStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    // Record page view for analytics
    recordPageView();
    seedDummyData();
  }, []);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStatus("submitting");
    setTimeout(() => {
      saveLead(formData);
      setBookingStatus("success");
      setFormData({ name: "", email: "", phone: "", service: services[0].name, date: "", time: "" });
      setTimeout(() => setBookingStatus("idle"), 5000);
    }, 1000);
  };

  return (
    <main className="relative min-h-screen bg-[#000000] overflow-hidden">
      {/* Navbar placeholder */}
      <nav className="fixed w-full z-50 top-0 glass-panel border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-gradient-nano">NANO</div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#services" className="hover:text-[#FFE600] transition-colors">Services</a>
          <a href="#book" className="hover:text-[#FFE600] transition-colors">Book Now</a>
          <a href="/dashboard" className="hidden sm:block text-white/50 hover:text-white transition-colors">Admin</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img
            style={{ y: yHero }}
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2674&auto=format&fit=crop"
            alt="Barbershop Background"
            className="w-full h-[120%] object-cover opacity-30 select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-nano text-[#FFE600] text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFE600] animate-pulse" />
            Redefining Style
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1] mb-6"
          >
            <span className="text-white">SHARP.</span><br />
            <span className="text-gradient-nano text-glow">REFINED.</span><br />
            <span className="text-white">NANO.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mb-10"
          >
            Experience the "nanobanaan" aesthetic. We don't just cut hair—we construct perfection in every detail, edge, and fade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#book" className="px-8 py-4 bg-[#FFE600] hover:bg-[#FFE600]/90 text-black font-bold rounded-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 box-glow">
              Book Appointment <ArrowUpRight className="w-5 h-5" />
            </a>
            <a href="#services" className="px-8 py-4 glass-panel hover:bg-white/10 text-white font-medium rounded-lg transition-all flex items-center justify-center">
              Explore Services
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">OUR SERVICES</h2>
            <div className="w-20 h-1 bg-[#FFE600]" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden glass-panel border border-white/5 hover:border-[#FFE600]/50 transition-colors"
              >
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-colors duration-500" />
                  <img
                    src={service.img}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 blur-[2px] group-hover:blur-none"
                  />
                  <div className="absolute top-4 right-4 z-20 glass-panel-nano px-3 py-1 rounded-full text-[#FFE600] font-bold text-sm">
                    {service.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-[#FFE600] transition-colors">{service.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                    <Clock className="w-4 h-4" /> {service.duration}
                  </div>
                  <p className="text-white/70">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="book" className="py-32 px-6 bg-[#0a0a0a] relative border-t border-white/5">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-black mb-6">SECURE YOUR <span className="text-gradient-nano">SPOT</span></h2>
              <p className="text-white/60 mb-8 max-w-md">Our schedules fill up fast. Lock in your time to guarantee the ultimate grooming experience.</p>

              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-white/80"><CheckCircle className="w-5 h-5 text-[#FFE600]" /> Walk-ins rarely accepted.</li>
                <li className="flex items-center gap-3 text-white/80"><CheckCircle className="w-5 h-5 text-[#FFE600]" /> Clean, sanitized environment.</li>
                <li className="flex items-center gap-3 text-white/80"><CheckCircle className="w-5 h-5 text-[#FFE600]" /> Top tier grooming products.</li>
              </ul>
            </div>

            <div className="flex-1 glass-panel p-8 rounded-2xl relative">
              {bookingStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-[#FFE600]/20 flex items-center justify-center text-[#FFE600] mb-2 box-glow">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Booking Confirmed</h3>
                  <p className="text-white/60">We look forward to seeing you. Your spot is locked in the system.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleBook} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                          required
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          type="email"
                          placeholder="john@me.com"
                          className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Phone</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                          required
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          type="tel"
                          placeholder="(555) 000-0000"
                          className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Service</label>
                    <div className="relative">
                      <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <select
                        value={formData.service}
                        onChange={e => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors appearance-none"
                      >
                        {services.map(s => <option key={s.id} value={s.name}>{s.name} - {s.price}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                        <input
                          required
                          value={formData.date}
                          onChange={e => setFormData({ ...formData, date: e.target.value })}
                          type="date"
                          className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors [&::-webkit-calendar-picker-indicator]:invert-[1] [&::-webkit-calendar-picker-indicator]:opacity-50"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-white/60 uppercase tracking-wider">Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                        <input
                          required
                          value={formData.time}
                          onChange={e => setFormData({ ...formData, time: e.target.value })}
                          type="time"
                          className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors [&::-webkit-calendar-picker-indicator]:invert-[1] [&::-webkit-calendar-picker-indicator]:opacity-50"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={bookingStatus === 'submitting'}
                    type="submit"
                    className="w-full mt-4 py-4 bg-[#FFE600] hover:bg-[#FFE600]/90 text-black font-bold rounded-lg transition-transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:scale-100"
                  >
                    {bookingStatus === 'submitting' ? 'Confirming...' : 'Confirm Booking'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center px-6">
        <div className="text-2xl font-black tracking-tighter text-white/20 mb-4 hover:text-[#FFE600] transition-colors">NANO</div>
        <p className="text-white/40 text-sm">© {new Date().getFullYear()} NANO Barbers. All rights reserved.</p>
        <p className="text-white/30 text-xs mt-2 text-center max-w-lg mx-auto">
          "nanobanaan" aesthetic brought to life. Not just a service, a lifestyle.
        </p>
      </footer>
    </main>
  );
}
