"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}

export const textRevealVariants: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  visible: (customDelay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1],
      delay: customDelay 
    }
  })
};

export default function TextReveal({ children, className = "", delay = 0, as = "div" }: TextRevealProps) {
  const Component = motion[as as keyof typeof motion] as React.ElementType;

  return (
    <Component
      custom={delay}
      variants={textRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </Component>
  );
}
