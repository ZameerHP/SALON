"use client";

import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import { Check } from "lucide-react";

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

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24 relative overflow-hidden">
      
      {/* Background Soft Bloom */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--color-sajjad-gold)]/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Page Header */}
        <div className="mb-24 text-center">
          <TextReveal as="h1" className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6">
            Transparent <span className="text-[var(--color-sajjad-gold)]">Pricing.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            No hidden fees. Just uncompromising quality and a premium experience tailored to your needs.
          </TextReveal>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {PACKAGES.map((pkg, idx) => (
            <TextReveal 
              key={pkg.name} 
              delay={0.1 * idx} 
              className={`relative bg-white/5 backdrop-blur-xl border ${pkg.popular ? 'border-[var(--color-sajjad-gold)] shadow-[0_0_40px_rgba(212,175,55,0.15)] transform md:-translate-y-4' : 'border-white/10'} p-10 flex flex-col h-full group hover:bg-white/10 transition-colors duration-500`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-sajjad-gold)] text-black text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-10 border-b border-white/10 pb-10">
                <h3 className="text-2xl font-bold text-white mb-4">{pkg.name}</h3>
                <p className="text-white/50 text-sm font-light mb-8">{pkg.description}</p>
                <div className="flex justify-center items-baseline gap-2">
                  <span className="text-5xl font-light text-[var(--color-sajjad-gold)]">{pkg.price}</span>
                  <span className="text-white/50 text-sm">/ session</span>
                </div>
              </div>

              <ul className="space-y-6 flex-grow mb-12">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-4 text-white/80 font-light">
                    <div className={`p-1 rounded-full ${pkg.popular ? 'bg-[var(--color-sajjad-gold)]/20 text-[var(--color-sajjad-gold)]' : 'bg-white/10 text-white'}`}>
                      <Check className="w-3 h-3" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <MagneticButton 
                  href="/booking" 
                  variant={pkg.popular ? "primary" : "outline"} 
                  className="w-full"
                >
                  Select Package
                </MagneticButton>
              </div>
            </TextReveal>
          ))}
        </div>

        {/* A La Carte Note */}
        <div className="mt-24 text-center border-t border-white/5 pt-12">
          <TextReveal as="p" delay={0.4} className="text-white/40 font-light max-w-2xl mx-auto">
            A la carte services are also available upon request. Please consult with your master barber for personalized treatments.
          </TextReveal>
        </div>

      </div>
    </main>
  );
}
