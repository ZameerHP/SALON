"use client";

import { motion } from "framer-motion";
import { TransitionLink } from "./TransitionLink";
import { Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <section className="relative w-full bg-[var(--color-sajjad-charcoal)] pt-24 pb-8 px-6 md:px-24 border-t border-white/5 z-30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-[var(--color-sajjad-gold)] font-bold text-2xl tracking-widest uppercase mb-6">
            Sajjad
          </h3>
          <p className="text-white/60 font-light leading-relaxed mb-8">
            Experience luxury grooming, expert craftsmanship, and premium service at Sajjad Hair Saloon.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[var(--color-sajjad-gold)] hover:border-[var(--color-sajjad-gold)] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[var(--color-sajjad-gold)] hover:border-[var(--color-sajjad-gold)] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h4 className="text-white font-medium tracking-widest uppercase mb-6 text-sm">Navigation</h4>
          <ul className="space-y-4">
            {["Home", "Services", "Gallery", "About", "Pricing", "Testimonials"].map((link) => (
              <li key={link}>
                <TransitionLink 
                  href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="text-white/60 hover:text-[var(--color-sajjad-gold)] transition-colors font-light"
                >
                  {link}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h4 className="text-white font-medium tracking-widest uppercase mb-6 text-sm">Contact Us</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-3 text-white/60 font-light">
              <MapPin className="w-5 h-5 text-[var(--color-sajjad-gold)] shrink-0 mt-1" />
              <span>123 Luxury Avenue,<br />Premium District, NY 10001</span>
            </li>
            <li className="flex items-center gap-3 text-white/60 font-light">
              <Phone className="w-5 h-5 text-[var(--color-sajjad-gold)] shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3 text-white/60 font-light">
              <Mail className="w-5 h-5 text-[var(--color-sajjad-gold)] shrink-0" />
              <span>experience@sajjadsalon.com</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div className="col-span-1">
          <h4 className="text-white font-medium tracking-widest uppercase mb-6 text-sm">Opening Hours</h4>
          <ul className="space-y-4 text-white/60 font-light">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Monday - Friday</span>
              <span className="text-white">9:00 AM - 8:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Saturday</span>
              <span className="text-white">10:00 AM - 6:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Sunday</span>
              <span className="text-[var(--color-sajjad-gold)]">Closed</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 tracking-widest uppercase">
        <p>&copy; {new Date().getFullYear()} Sajjad Hair Saloon. All Rights Reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </section>
  );
}
