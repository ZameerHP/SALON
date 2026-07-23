"use client";

import { useRef } from "react";
import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import { Check } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const PACKAGES = [
  {
    name: "The Classic",
    price: "$65",
    description: "The essential grooming experience.",
    features: [
      "Signature Hair Cut",
      "Hot Lather Neck Shave",
      "Invigorating Scalp Massage",
      "Premium Styling"
    ],
    popular: false,
  },
  {
    name: "The Prestige",
    price: "$110",
    description: "Our signature head-to-toe grooming.",
    features: [
      "Signature Hair Cut",
      "Royal Straight Razor Shave",
      "Beard Sculpting & Oil",
      "Deep Cleansing Facial",
      "Premium Styling & Cologne"
    ],
    popular: true,
  },
  {
    name: "The Ultimate",
    price: "$185",
    description: "The absolute pinnacle of luxury.",
    features: [
      "Master Barber Exclusive Cut",
      "Royal Shave & Facial",
      "Premium Hair Spa Treatment",
      "Grey Blending / Color",
      "Exclusive Lounge Access",
      "Complimentary Beverage"
    ],
    popular: false,
  }
];

function TiltCard({ pkg, idx }: { pkg: any; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 + idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`relative bg-white/[0.02] backdrop-blur-xl border ${pkg.popular ? 'border-[var(--color-sajjad-gold)] shadow-[0_0_50px_rgba(212,175,55,0.2)] md:-translate-y-4' : 'border-white/10'} p-10 flex flex-col h-full group hover:bg-white/[0.04] transition-colors duration-500 rounded-lg`}
    >
      <div 
        style={{ transform: "translateZ(50px)" }} 
        className="absolute inset-0 pointer-events-none rounded-lg group-hover:bg-[radial-gradient(circle_at_var(--x,_50%)_var(--y,_50%),_rgba(255,255,255,0.06)_0%,_transparent_100%)] transition-colors duration-300"
      />
      
      {pkg.popular && (
        <div style={{ transform: "translateZ(60px)" }} className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-sajjad-gold)] text-black text-xs font-bold tracking-widest uppercase px-6 py-2 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.6)]">
          Most Popular
        </div>
      )}

      <div style={{ transform: "translateZ(40px)" }} className="text-center mb-10 border-b border-white/10 pb-10">
        <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{pkg.name}</h3>
        <p className="text-white/60 text-sm font-light mb-8">{pkg.description}</p>
        <div className="flex justify-center items-baseline gap-2">
          <span className="text-6xl font-light text-[var(--color-sajjad-gold)] drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">{pkg.price}</span>
          <span className="text-white/50 text-sm">/ session</span>
        </div>
      </div>

      <ul style={{ transform: "translateZ(30px)" }} className="space-y-6 flex-grow mb-12">
        {pkg.features.map((feature: string, fIdx: number) => (
          <li key={fIdx} className="flex items-center gap-4 text-white/80 font-light">
            <div className={`p-1.5 rounded-full ${pkg.popular ? 'bg-[var(--color-sajjad-gold)]/20 text-[var(--color-sajjad-gold)]' : 'bg-white/10 text-white'}`}>
              <Check className="w-3 h-3" />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      <div style={{ transform: "translateZ(50px)" }} className="mt-auto relative z-20">
        <MagneticButton 
          href="/booking" 
          variant={pkg.popular ? "primary" : "outline"} 
          className="w-full shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        >
          Select Package
        </MagneticButton>
      </div>
    </motion.div>
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24 relative overflow-hidden [perspective:1000px]">
      
      {/* Background Soft Bloom */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-[var(--color-sajjad-gold)]/5 rounded-full blur-[150px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Page Header */}
        <div className="mb-24 text-center">
          <TextReveal as="h1" className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-6 drop-shadow-[0_0_40px_rgba(212,175,55,0.3)]">
            Transparent <span className="text-[var(--color-sajjad-gold)] drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]">Pricing.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            No hidden fees. Just uncompromising quality and a premium experience tailored to your needs.
          </TextReveal>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {PACKAGES.map((pkg, idx) => (
            <TiltCard key={pkg.name} pkg={pkg} idx={idx} />
          ))}
        </div>

        {/* A La Carte Note */}
        <div className="mt-32 text-center border-t border-white/10 pt-16">
          <TextReveal as="p" delay={0.4} className="text-white/40 font-light max-w-2xl mx-auto text-lg">
            A la carte services are also available upon request. Please consult with your master barber for personalized treatments.
          </TextReveal>
        </div>

      </div>
    </main>
  );
}
