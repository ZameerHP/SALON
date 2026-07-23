"use client";

import { useRef } from "react";
import TextReveal from "@/components/TextReveal";
import { motion, useScroll, useTransform } from "framer-motion";

const TIMELINE = [
  {
    year: "2010",
    title: "The Inception",
    description: "Sajjad Ali opened a single-chair studio with a vision to redefine men's grooming, focusing purely on craftsmanship."
  },
  {
    year: "2015",
    title: "The Expansion",
    description: "Moved to our current flagship location, expanding the team to include internationally trained master barbers."
  },
  {
    year: "2020",
    title: "The Academy",
    description: "Launched the Sajjad Grooming Academy to pass down traditional techniques to the next generation of artisans."
  },
  {
    year: "2023",
    title: "Global Recognition",
    description: "Awarded 'Best Premium Barber Experience' and launched our exclusive line of bespoke grooming products."
  }
];

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24 overflow-hidden relative">
      
      {/* Floating Particles/Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[var(--color-sajjad-gold)]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-[var(--color-sajjad-charcoal)]/40 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero Section */}
      <section ref={containerRef} className="px-6 md:px-12 max-w-7xl mx-auto mb-40 relative z-10 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <TextReveal as="h1" className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-8 drop-shadow-[0_0_40px_rgba(212,175,55,0.3)]">
              A Legacy Of <br />
              <span className="text-[var(--color-sajjad-gold)]">Excellence.</span>
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-white/70 text-xl font-light leading-relaxed mb-6">
              Sajjad Hair Saloon was founded on a simple yet profound principle: grooming is not a chore; it is a ritual. It is the quiet moment before the noise of the day begins.
            </TextReveal>
            <TextReveal as="p" delay={0.3} className="text-white/50 text-lg font-light leading-relaxed">
              We have painstakingly designed an environment that reflects our commitment to perfection. From the vintage leather chairs to the ambient lighting, every element exists to elevate your experience.
            </TextReveal>
          </div>
          
          <TextReveal delay={0.4} className="relative aspect-[4/5] w-full overflow-hidden rounded-sm group">
            <div className="absolute inset-0 bg-black/40 z-10 transition-colors duration-1000 group-hover:bg-transparent" />
            <motion.img 
              style={{ y: y1, scale }}
              src="https://images.unsplash.com/photo-1521590832167-7bfcfaa6362f?auto=format&fit=crop&q=80&w=1200" 
              alt="Barber Shop Interior" 
              className="absolute inset-0 w-full h-[140%] object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000 ease-[0.16,1,0.3,1] origin-center"
            />
          </TextReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-40 px-6 md:px-12 border-y border-white/5 mb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-sajjad-charcoal)] z-0" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed opacity-5 mix-blend-screen z-0" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <TextReveal as="h2" className="text-3xl md:text-5xl font-bold text-white mb-12 tracking-widest uppercase">
            Our Mission
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-3xl md:text-5xl text-[var(--color-sajjad-gold)] font-light leading-snug drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            "To restore the lost art of the gentleman's barbershop, blending time-honored traditions with modern luxury."
          </TextReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <TextReveal as="h2" className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
            Our <span className="text-[var(--color-sajjad-gold)]">Journey.</span>
          </TextReveal>
        </div>

        <div className="space-y-24 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-gradient-to-b before:from-[var(--color-sajjad-gold)]/0 before:via-[var(--color-sajjad-gold)]/50 before:to-transparent">
          {TIMELINE.map((item, idx) => (
            <motion.div 
              key={item.year} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--color-sajjad-gold)] bg-black text-[var(--color-sajjad-gold)] shadow-[0_0_30px_rgba(212,175,55,0.6)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:scale-125 transition-transform duration-500">
                <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-4rem)] p-8 md:p-12 rounded-sm bg-white/[0.02] backdrop-blur-sm border border-white/5 hover:border-[var(--color-sajjad-gold)]/30 hover:bg-white/[0.04] transition-all duration-700 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                <span className="text-[var(--color-sajjad-gold)] font-bold tracking-widest text-lg mb-4 block drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]">{item.year}</span>
                <h3 className="text-3xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-white/60 font-light leading-relaxed text-lg">{item.description}</p>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
