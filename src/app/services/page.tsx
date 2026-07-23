"use client";

import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";

const SERVICES = [
  {
    id: "01",
    title: "Signature Hair Cut",
    duration: "45 Min",
    price: "$65",
    desc: "A meticulous haircut tailored to your face shape and personal style, finishing with a hot towel neck shave and styling.",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "02",
    title: "Beard Sculpting",
    duration: "30 Min",
    price: "$45",
    desc: "Precision beard shaping using shears and clippers, ending with a straight razor line-up and premium beard oil application.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "03",
    title: "Royal Shave",
    duration: "45 Min",
    price: "$55",
    desc: "The traditional hot towel wet shave using a master straight razor, rich lather, and cold towel finish for ultimate relaxation.",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "04",
    title: "Luxury Facial",
    duration: "60 Min",
    price: "$85",
    desc: "A rejuvenating treatment to cleanse, exfoliate, and hydrate your skin, removing impurities and restoring a healthy glow.",
    img: "https://images.unsplash.com/photo-1512633017083-67231aba710d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "05",
    title: "Hair Coloring",
    duration: "120 Min",
    price: "$120+",
    desc: "Professional gray blending or complete color transformation using premium, nourishing dye formulations.",
    img: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "06",
    title: "Premium Hair Spa",
    duration: "45 Min",
    price: "$75",
    desc: "Deep conditioning and scalp massage treatment to restore moisture and vitality to damaged or dry hair.",
    img: "https://images.unsplash.com/photo-1516975080661-46bfa31eb3ec?auto=format&fit=crop&q=80&w=800"
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="mb-24 text-center md:text-left">
          <TextReveal as="h1" className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6">
            Our <span className="text-[var(--color-sajjad-gold)]">Services.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
            Every treatment is an experience. We combine technical mastery with the finest products to deliver unparalleled results.
          </TextReveal>
        </div>

        {/* Services List - Editorial Layout */}
        <div className="space-y-32">
          {SERVICES.map((service, idx) => (
            <div key={service.id} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}>
              
              {/* Image Reveal */}
              <TextReveal delay={0.1} className="w-full md:w-1/2 aspect-[4/5] relative overflow-hidden group">
                <div className="absolute inset-0 bg-[var(--color-sajjad-gold)]/10 group-hover:bg-transparent transition-colors duration-700 z-10 mix-blend-overlay"></div>
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-[0.16,1,0.3,1]"
                />
              </TextReveal>

              {/* Content */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <TextReveal delay={0.2} className="text-[var(--color-sajjad-gold)] font-bold tracking-widest text-sm mb-4">
                  {service.id} — {service.duration}
                </TextReveal>
                <TextReveal as="h2" delay={0.3} className="text-4xl md:text-5xl font-bold text-white mb-6">
                  {service.title}
                </TextReveal>
                <TextReveal as="p" delay={0.4} className="text-white/60 font-light text-lg leading-relaxed mb-8 max-w-lg">
                  {service.desc}
                </TextReveal>
                <TextReveal delay={0.5} className="flex items-center gap-8">
                  <span className="text-3xl font-light text-white">{service.price}</span>
                  <MagneticButton href="/booking" variant="outline">
                    Book Now
                  </MagneticButton>
                </TextReveal>
              </div>

            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
