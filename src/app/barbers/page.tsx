"use client";

import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import { Scissors, Award, Clock } from "lucide-react";

const BARBERS = [
  {
    name: "Sajjad Ali",
    role: "Founder & Master Barber",
    experience: "15+ Years",
    specialties: "Precision Fades, Royal Shaves",
    awards: "Barber of the Year 2023",
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800",
    bio: "With over a decade of mastery in classic and contemporary grooming, Sajjad established the saloon to elevate the barbering experience to an art form."
  },
  {
    name: "Marcus Thorne",
    role: "Senior Stylist",
    experience: "10 Years",
    specialties: "Textured Cuts, Color Specialist",
    awards: "Best Stylist NYC 2022",
    img: "https://images.unsplash.com/photo-1620052581691-863a3d24ab05?auto=format&fit=crop&q=80&w=800",
    bio: "Marcus brings a modern, editorial edge to the team, specializing in transformative cuts and bespoke coloring techniques for the modern gentleman."
  },
  {
    name: "Elias Vance",
    role: "Grooming Specialist",
    experience: "8 Years",
    specialties: "Beard Sculpting, Scissor Work",
    awards: "Master of Craft 2021",
    img: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&q=80&w=800",
    bio: "Elias focuses on the meticulous details of beard architecture and traditional scissor cuts, ensuring every client leaves looking impeccably sharp."
  }
];

export default function BarbersPage() {
  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="mb-24 text-center">
          <TextReveal as="h1" className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6">
            Master <span className="text-[var(--color-sajjad-gold)]">Craftsmen.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Meet the artisans behind the blades. Our team represents the pinnacle of global grooming talent.
          </TextReveal>
        </div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {BARBERS.map((barber, idx) => (
            <div key={barber.name} className="group flex flex-col">
              
              {/* Image Card */}
              <TextReveal delay={0.1 * idx} className="relative aspect-[3/4] mb-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                <img 
                  src={barber.img} 
                  alt={barber.name} 
                  className="w-full h-full object-cover filter grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-[0.16,1,0.3,1]"
                />
                
                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-bold text-white mb-1">{barber.name}</h3>
                  <p className="text-[var(--color-sajjad-gold)] tracking-widest text-sm uppercase">{barber.role}</p>
                </div>
              </TextReveal>

              {/* Bio & Details */}
              <TextReveal delay={0.2 + (0.1 * idx)} className="flex-grow flex flex-col">
                <p className="text-white/60 font-light leading-relaxed mb-6">
                  {barber.bio}
                </p>

                <div className="space-y-4 mb-8 text-sm text-white/80 font-light border-y border-white/10 py-6">
                  <div className="flex items-center gap-4">
                    <Clock className="w-4 h-4 text-[var(--color-sajjad-gold)]" />
                    <span>{barber.experience} Experience</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Scissors className="w-4 h-4 text-[var(--color-sajjad-gold)]" />
                    <span>{barber.specialties}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Award className="w-4 h-4 text-[var(--color-sajjad-gold)]" />
                    <span>{barber.awards}</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <MagneticButton href={`/booking?barber=${encodeURIComponent(barber.name)}`} variant="outline" className="w-full">
                    Book {barber.name.split(" ")[0]}
                  </MagneticButton>
                </div>
              </TextReveal>

            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
