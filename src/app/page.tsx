"use client";

import { motion, Variants } from "framer-motion";
import CanvasSequence from "@/components/CanvasSequence";
import { ArrowRight, Phone } from "lucide-react";

const textRevealVariants: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <main className="relative w-full bg-[var(--color-sajjad-pure-black)]">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center pointer-events-auto mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[var(--color-sajjad-gold)] font-bold text-xl tracking-widest uppercase"
        >
          Sajjad
        </motion.div>
        <motion.button 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.7 }}
          className="text-white text-sm uppercase tracking-widest hover:text-[var(--color-sajjad-gold)] transition-colors duration-300"
        >
          Menu
        </motion.button>
      </nav>

      {/* Main Canvas Experience */}
      <CanvasSequence>
        
        {/* Scene 1: Hero */}
        <section className="h-screen w-full flex flex-col justify-center items-center px-6 text-center pointer-events-auto snap-start">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="max-w-4xl"
          >
            <motion.h1 
              variants={textRevealVariants}
              className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 drop-shadow-[0_0_30px_rgba(212,175,55,0.2)]"
            >
              Luxury Grooming.<br />
              <span className="text-[var(--color-sajjad-gold)]">Perfected Every Day.</span>
            </motion.h1>
            <motion.p 
              variants={textRevealVariants}
              className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Welcome to Sajjad Hair Saloon, where precision haircuts, expert grooming, and premium service create an unforgettable experience.
            </motion.p>
            <motion.div variants={textRevealVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group relative px-8 py-4 bg-[var(--color-sajjad-gold)] text-black font-medium tracking-wide uppercase text-sm overflow-hidden flex items-center gap-2 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-500 hover:-translate-y-1">
                <span className="relative z-10">Book Appointment</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </button>
              <button className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium tracking-wide uppercase text-sm hover:bg-white/5 hover:border-white/40 transition-all duration-300">
                Explore Services
              </button>
            </motion.div>
          </motion.div>
        </section>

        {/* Scene 2: The Storefront */}
        <section className="h-screen w-full flex flex-col justify-center items-start px-8 md:px-24 pointer-events-none">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="max-w-2xl pointer-events-auto"
          >
            <motion.h2 variants={textRevealVariants} className="text-4xl md:text-6xl font-bold text-white mb-4">
              Premium Grooming<br />Begins Here.
            </motion.h2>
            <motion.p variants={textRevealVariants} className="text-lg text-white/70 font-light">
              Step into a salon where craftsmanship meets luxury.
            </motion.p>
          </motion.div>
        </section>

        {/* Scene 3: The Entrance */}
        <section className="h-screen w-full flex flex-col justify-center items-end px-8 md:px-24 text-right pointer-events-none">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="max-w-2xl pointer-events-auto"
          >
            <motion.h2 variants={textRevealVariants} className="text-4xl md:text-6xl font-bold text-white mb-4">
              Luxury Interior.
            </motion.h2>
            <motion.p variants={textRevealVariants} className="text-lg text-white/70 font-light">
              Designed for comfort, elegance, and relaxation.
            </motion.p>
          </motion.div>
        </section>

        {/* Scene 4: The Cut */}
        <section className="h-screen w-full flex flex-col justify-center items-center px-6 text-center pointer-events-none">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="max-w-3xl pointer-events-auto"
          >
            <motion.h2 variants={textRevealVariants} className="text-5xl md:text-7xl font-bold text-white mb-4">
              Precision In <span className="text-[var(--color-sajjad-bronze)]">Every Cut.</span>
            </motion.h2>
            <motion.p variants={textRevealVariants} className="text-xl text-white/70 font-light">
              Every haircut is crafted with passion and perfection.
            </motion.p>
          </motion.div>
        </section>

        {/* Scene 5: The Details */}
        <section className="h-screen w-full flex flex-col justify-end items-start px-8 md:px-24 pb-32 pointer-events-none">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="max-w-2xl pointer-events-auto"
          >
            <motion.h2 variants={textRevealVariants} className="text-4xl md:text-6xl font-bold text-[var(--color-sajjad-gold)] mb-4">
              Crafted By Professionals.
            </motion.h2>
            <motion.p variants={textRevealVariants} className="text-lg text-white/70 font-light">
              Experience premium grooming with expert techniques.
            </motion.p>
          </motion.div>
        </section>

        {/* Scene 6: The Result */}
        <section className="h-screen w-full flex flex-col justify-center items-center px-6 text-center pointer-events-auto">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="max-w-4xl"
          >
            <motion.h2 variants={textRevealVariants} className="text-5xl md:text-7xl font-bold text-white mb-6">
              Walk Out With<br />Confidence.
            </motion.h2>
            <motion.p variants={textRevealVariants} className="text-xl text-white/80 font-light mb-10">
              Because your style deserves perfection.
            </motion.p>
            <motion.button 
              variants={textRevealVariants}
              className="px-10 py-5 bg-white text-black font-semibold tracking-widest uppercase hover:bg-[var(--color-sajjad-gold)] transition-colors duration-500 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(212,175,55,0.5)]"
            >
              Book Your Appointment
            </motion.button>
          </motion.div>
        </section>

      </CanvasSequence>

      {/* Footer & Final CTA Section */}
      <section className="relative w-full min-h-[60vh] bg-[var(--color-sajjad-charcoal)] flex flex-col justify-center items-center px-6 py-24 text-center border-t border-white/5 z-30">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="max-w-3xl"
        >
          <motion.h2 variants={textRevealVariants} className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready For Your Best Look?
          </motion.h2>
          <motion.p variants={textRevealVariants} className="text-lg text-white/60 font-light mb-10">
            Experience luxury grooming, expert craftsmanship, and premium service at Sajjad Hair Saloon.
          </motion.p>
          <motion.div variants={textRevealVariants} className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="px-8 py-4 bg-[var(--color-sajjad-gold)] text-black font-medium tracking-widest uppercase text-sm hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Book Appointment
            </button>
            <button className="px-8 py-4 bg-transparent border border-[var(--color-sajjad-gold)] text-[var(--color-sajjad-gold)] font-medium tracking-widest uppercase text-sm hover:bg-[var(--color-sajjad-gold)]/10 flex items-center justify-center gap-2 transition-colors duration-300">
              <Phone className="w-4 h-4" />
              Call Now
            </button>
          </motion.div>
        </motion.div>
        
        <footer className="absolute bottom-0 left-0 w-full p-8 flex flex-col md:flex-row justify-between items-center border-t border-white/5 text-sm text-white/40 font-light">
          <p>&copy; {new Date().getFullYear()} Sajjad Hair Saloon. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Location</a>
          </div>
        </footer>
      </section>

    </main>
  );
}
