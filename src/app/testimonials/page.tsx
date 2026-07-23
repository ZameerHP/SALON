"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    name: "Alexander Pierce",
    date: "October 2023",
    text: "The most immaculate grooming experience I've ever had. Sajjad and his team understand the nuances of a classic cut better than anyone in the city. Truly a masterclass in barbering.",
    rating: 5
  },
  {
    id: 2,
    name: "David Chen",
    date: "September 2023",
    text: "From the moment you walk in, you're treated like royalty. The attention to detail during the royal shave was unparalleled. I won't go anywhere else.",
    rating: 5
  },
  {
    id: 3,
    name: "Michael Sterling",
    date: "August 2023",
    text: "An oasis of luxury. The ambiance, the precision, and the professionalism are unmatched. Highly recommend the VIP grooming package.",
    rating: 5
  }
];

export default function TestimonialsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-sajjad-gold)]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-24 text-center">
          <TextReveal as="h1" className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6">
            Client <span className="text-[var(--color-sajjad-gold)]">Stories.</span>
          </TextReveal>
          <TextReveal delay={0.2} className="flex flex-col items-center justify-center gap-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[var(--color-sajjad-gold)] text-[var(--color-sajjad-gold)]" />
              ))}
            </div>
            <p className="text-white/80 tracking-widest text-sm uppercase">4.9/5 Average on Google Reviews</p>
          </TextReveal>
        </div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="relative min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-20"
              >
                <Quote className="w-16 h-16 text-[var(--color-sajjad-gold)]/20 mb-8" />
                <p className="text-2xl md:text-4xl text-white font-light leading-relaxed mb-10">
                  "{REVIEWS[currentIndex].text}"
                </p>
                <div>
                  <h4 className="text-[var(--color-sajjad-gold)] font-bold text-lg tracking-widest uppercase mb-1">
                    {REVIEWS[currentIndex].name}
                  </h4>
                  <p className="text-white/40 text-sm">{REVIEWS[currentIndex].date}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-8 mt-12">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-[var(--color-sajjad-gold)] transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-[var(--color-sajjad-gold)]' : 'bg-white/20'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-[var(--color-sajjad-gold)] transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
