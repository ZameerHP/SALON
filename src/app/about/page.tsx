"use client";

import TextReveal from "@/components/TextReveal";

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
  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24">
      
      {/* Hero Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <TextReveal as="h1" className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8">
              A Legacy Of <br />
              <span className="text-[var(--color-sajjad-gold)]">Excellence.</span>
            </TextReveal>
            <TextReveal as="p" delay={0.2} className="text-white/60 text-lg font-light leading-relaxed mb-6">
              Sajjad Hair Saloon was founded on a simple yet profound principle: grooming is not a chore; it is a ritual. It is the quiet moment before the noise of the day begins.
            </TextReveal>
            <TextReveal as="p" delay={0.3} className="text-white/60 text-lg font-light leading-relaxed">
              We have painstakingly designed an environment that reflects our commitment to perfection. From the vintage leather chairs to the ambient lighting, every element exists to elevate your experience.
            </TextReveal>
          </div>
          
          <TextReveal delay={0.4} className="relative aspect-[4/5] w-full overflow-hidden">
            <div className="absolute inset-0 bg-black/20 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1521590832167-7bfcfaa6362f?auto=format&fit=crop&q=80&w=800" 
              alt="Barber Shop Interior" 
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000 ease-[0.16,1,0.3,1]"
            />
          </TextReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[var(--color-sajjad-charcoal)] py-32 px-6 md:px-12 border-y border-white/5 mb-32">
        <div className="max-w-5xl mx-auto text-center">
          <TextReveal as="h2" className="text-3xl md:text-5xl font-bold text-white mb-12">
            Our Mission
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-2xl md:text-4xl text-[var(--color-sajjad-gold)] font-light leading-snug">
            "To restore the lost art of the gentleman's barbershop, blending time-honored traditions with modern luxury."
          </TextReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <TextReveal as="h2" className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Journey
          </TextReveal>
        </div>

        <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {TIMELINE.map((item, idx) => (
            <div key={item.year} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              <TextReveal delay={0.1} className="flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-sajjad-gold)] bg-[var(--color-sajjad-pure-black)] text-[var(--color-sajjad-gold)] shadow-[0_0_15px_rgba(212,175,55,0.4)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2 h-2 bg-[var(--color-sajjad-gold)] rounded-full" />
              </TextReveal>
              
              <TextReveal delay={0.2} className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-lg bg-white/5 border border-white/5 hover:border-[var(--color-sajjad-gold)]/50 transition-colors duration-500">
                <span className="text-[var(--color-sajjad-gold)] font-bold tracking-widest text-sm mb-2 block">{item.year}</span>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 font-light leading-relaxed">{item.description}</p>
              </TextReveal>

            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
