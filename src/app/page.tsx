"use client";

import CanvasSequence from "@/components/CanvasSequence";
import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="relative w-full bg-[var(--color-sajjad-pure-black)]">
      
      {/* Main Canvas Experience */}
      <CanvasSequence>
        
        {/* Scene 1: Hero */}
        <section className="h-screen w-full flex flex-col justify-center items-center px-6 text-center pointer-events-auto snap-start relative z-10">
          <div className="max-w-4xl pt-20">
            <TextReveal as="h1" className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-[0_0_80px_rgba(212,175,55,0.8)]">
              Luxury Grooming.<br />
              <span className="text-[var(--color-sajjad-gold)] drop-shadow-[0_0_40px_rgba(212,175,55,1)]">Perfected Every Day.</span>
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
              Welcome to Sajjad Hair Saloon, where precision haircuts, expert grooming, and premium service create an unforgettable experience.
            </TextReveal>
            <TextReveal delay={0.4} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <MagneticButton href="/booking" variant="primary">
                <span className="relative z-10 flex items-center gap-2">
                  Book Appointment <ArrowRight className="w-4 h-4" />
                </span>
              </MagneticButton>
              <MagneticButton href="/services" variant="outline">
                Explore Services
              </MagneticButton>
            </TextReveal>
          </div>
        </section>

        {/* Scene 2: The Storefront */}
        <section className="h-screen w-full flex flex-col justify-center items-start px-8 md:px-24 pointer-events-none">
          <div className="max-w-2xl pointer-events-auto">
            <TextReveal as="h2" className="text-4xl md:text-6xl font-bold text-white mb-6">
              Premium Grooming<br />Begins Here.
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-xl text-white/70 font-light leading-relaxed">
              Step into a sanctuary where craftsmanship meets luxury. Our environment is meticulously designed to provide an escape from the ordinary.
            </TextReveal>
          </div>
        </section>

        {/* Scene 3: The Entrance */}
        <section className="h-screen w-full flex flex-col justify-center items-end px-8 md:px-24 text-right pointer-events-none">
          <div className="max-w-2xl pointer-events-auto">
            <TextReveal as="h2" className="text-4xl md:text-6xl font-bold text-white mb-6">
              Luxury Interior.
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-xl text-white/70 font-light leading-relaxed">
              Designed for absolute comfort and unparalleled elegance. From our bespoke seating to ambient lighting, every detail matters.
            </TextReveal>
          </div>
        </section>

        {/* Scene 4: The Cut */}
        <section className="h-screen w-full flex flex-col justify-center items-center px-6 text-center pointer-events-none">
          <div className="max-w-3xl pointer-events-auto">
            <TextReveal as="h2" className="text-5xl md:text-7xl font-bold text-white mb-6">
              Precision In <span className="text-[var(--color-sajjad-bronze)]">Every Cut.</span>
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-xl md:text-2xl text-white/70 font-light leading-relaxed">
              Master barbers employing time-honored techniques combined with modern styling. Your hair is our canvas.
            </TextReveal>
          </div>
        </section>

        {/* Scene 5: The Details */}
        <section className="h-screen w-full flex flex-col justify-end items-start px-8 md:px-24 pb-40 pointer-events-none">
          <div className="max-w-2xl pointer-events-auto">
            <TextReveal as="h2" className="text-4xl md:text-6xl font-bold text-[var(--color-sajjad-gold)] mb-6">
              Crafted By Professionals.
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-xl text-white/70 font-light leading-relaxed mb-8">
              Experience grooming elevated to an art form, using only the world's most exclusive products.
            </TextReveal>
            <TextReveal delay={0.4}>
              <MagneticButton href="/barbers" variant="outline">
                Meet Our Master Barbers
              </MagneticButton>
            </TextReveal>
          </div>
        </section>

        {/* Scene 6: The Result */}
        <section className="h-screen w-full flex flex-col justify-center items-center px-6 text-center pointer-events-auto">
          <div className="max-w-4xl">
            <TextReveal as="h2" className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8">
              Walk Out With<br />Confidence.
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-xl md:text-2xl text-white/80 font-light mb-12">
              Because your personal style deserves nothing short of perfection.
            </TextReveal>
            <TextReveal delay={0.4}>
              <MagneticButton href="/booking" variant="secondary" className="px-12 py-6 text-lg">
                Reserve Your Chair
              </MagneticButton>
            </TextReveal>
          </div>
        </section>

      </CanvasSequence>

    </main>
  );
}
