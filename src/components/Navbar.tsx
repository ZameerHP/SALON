"use client";

import { motion } from "framer-motion";
import { TransitionLink } from "./TransitionLink";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Barbers", href: "/barbers" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="fixed top-0 left-0 w-full h-[80px] z-50 px-8 flex justify-between items-center bg-black/30 backdrop-blur-md border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] pointer-events-auto"
    >
      {/* Logo */}
      <TransitionLink 
        href="/" 
        className="text-[var(--color-sajjad-gold)] font-bold text-xl tracking-widest uppercase hover:opacity-80 transition-opacity"
      >
        Sajjad
      </TransitionLink>

      {/* Center Links */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <TransitionLink
              key={link.name}
              href={link.href}
              className={`relative group text-sm uppercase tracking-widest transition-colors duration-300 ${
                isActive ? "text-[var(--color-sajjad-gold)]" : "text-white hover:text-[var(--color-sajjad-gold)]"
              }`}
            >
              {link.name}
              <span 
                className={`absolute left-0 -bottom-2 h-[1px] bg-[var(--color-sajjad-gold)] transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_10px_rgba(212,175,55,0.8)] ${
                  isActive ? "w-full shadow-[0_0_10px_rgba(212,175,55,0.8)]" : "w-0"
                }`} 
              />
            </TransitionLink>
          );
        })}
      </div>

      {/* CTA Right */}
      <TransitionLink 
        href="/booking"
        className="hidden md:flex px-6 py-3 border border-[var(--color-sajjad-gold)] text-[var(--color-sajjad-gold)] text-xs uppercase tracking-widest hover:bg-[var(--color-sajjad-gold)] hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-500"
      >
        Book Appointment
      </TransitionLink>

      {/* Mobile Menu Toggle (Simplified placeholder) */}
      <button className="md:hidden text-white uppercase text-xs tracking-widest">
        Menu
      </button>
    </motion.nav>
  );
}
