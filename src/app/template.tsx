"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-[100vw] h-[100vh] bg-black z-[9999] origin-left pointer-events-none"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
      />
      {children}
    </>
  );
}
