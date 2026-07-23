"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { TransitionLink } from "./TransitionLink";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}

export default function MagneticButton({ children, href, className = "", variant = "primary" }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = buttonRef.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseClasses = "relative px-8 py-4 font-medium tracking-widest uppercase text-sm flex items-center justify-center gap-2 transition-all duration-300";
  
  const variants = {
    primary: "bg-[var(--color-sajjad-gold)] text-black hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]",
    secondary: "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]",
    outline: "bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/40"
  };

  const Component = href ? TransitionLink : "button";

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <Component 
        href={href as string} 
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
        {children}
      </Component>
    </motion.div>
  );
}
