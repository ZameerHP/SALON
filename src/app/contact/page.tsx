"use client";

import TextReveal from "@/components/TextReveal";
import MagneticButton from "@/components/MagneticButton";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-20 text-center md:text-left">
          <TextReveal as="h1" className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6">
            Get In <span className="text-[var(--color-sajjad-gold)]">Touch.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
            Whether you have a question about our services or need assistance with your booking, we are here to help.
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div className="space-y-16">
            
            <TextReveal delay={0.1} className="space-y-8">
              <h3 className="text-[var(--color-sajjad-gold)] font-bold tracking-widest uppercase text-sm mb-6">Contact Information</h3>
              
              <a href="#" className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[var(--color-sajjad-gold)] transition-colors">
                  <MapPin className="w-5 h-5 text-white/50 group-hover:text-[var(--color-sajjad-gold)] transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Visit Us</h4>
                  <p className="text-white/50 font-light leading-relaxed group-hover:text-white/80 transition-colors">
                    123 Luxury Avenue,<br />Premium District, NY 10001
                  </p>
                </div>
              </a>

              <a href="tel:+15551234567" className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[var(--color-sajjad-gold)] transition-colors">
                  <Phone className="w-5 h-5 text-white/50 group-hover:text-[var(--color-sajjad-gold)] transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Call Us</h4>
                  <p className="text-white/50 font-light group-hover:text-white/80 transition-colors">
                    +1 (555) 123-4567
                  </p>
                </div>
              </a>

              <a href="mailto:experience@sajjadsalon.com" className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[var(--color-sajjad-gold)] transition-colors">
                  <Mail className="w-5 h-5 text-white/50 group-hover:text-[var(--color-sajjad-gold)] transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email Us</h4>
                  <p className="text-white/50 font-light group-hover:text-white/80 transition-colors">
                    experience@sajjadsalon.com
                  </p>
                </div>
              </a>
            </TextReveal>

            <TextReveal delay={0.2}>
              <h3 className="text-[var(--color-sajjad-gold)] font-bold tracking-widest uppercase text-sm mb-6">Social</h3>
              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors border border-white/10 px-6 py-3 rounded-full hover:border-white/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> Instagram
                </a>
                <a href="#" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors border border-white/10 px-6 py-3 rounded-full hover:border-white/30">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </TextReveal>

          </div>

          {/* Contact Form */}
          <TextReveal delay={0.3} className="bg-[var(--color-sajjad-charcoal)] p-8 md:p-12 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-sajjad-gold)]/5 rounded-full blur-[60px] pointer-events-none" />
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Send a Message</h3>
            
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-white/50 text-xs tracking-widest uppercase mb-2 block">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
                </div>
                <div>
                  <label className="text-white/50 text-xs tracking-widest uppercase mb-2 block">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="text-white/50 text-xs tracking-widest uppercase mb-2 block">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/10 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
              </div>

              <div>
                <label className="text-white/50 text-xs tracking-widest uppercase mb-2 block">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/10 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors resize-none" />
              </div>

              <div className="pt-4">
                <MagneticButton variant="primary">
                  Send Message
                </MagneticButton>
              </div>
            </form>
          </TextReveal>

        </div>

        {/* Map Placeholder */}
        <TextReveal delay={0.4} className="mt-24 w-full h-[400px] bg-[var(--color-sajjad-charcoal)] border border-white/5 flex items-center justify-center filter grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
           <MapPin className="w-12 h-12 text-white/20" />
           <span className="text-white/20 uppercase tracking-widest ml-4 font-bold">Interactive Google Map</span>
        </TextReveal>

      </div>
    </main>
  );
}
