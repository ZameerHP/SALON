"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import { X } from "lucide-react";

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1534293230397-c06bfff90ab5?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1512633017083-67231aba710d?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=1000",
  "https://images.unsplash.com/photo-1516975080661-46bfa31eb3ec?auto=format&fit=crop&q=80&w=1000",
];

function VelocityImage({ img, idx, skew, setSelectedImage }: { img: string, idx: number, skew: any, setSelectedImage: any }) {
  return (
    <motion.div 
      style={{ skewY: skew }}
      layoutId={`gallery-image-${idx}`}
      onClick={() => setSelectedImage(img)}
      className="relative w-full overflow-hidden cursor-pointer group break-inside-avoid mb-6 rounded-md shadow-[0_20px_40px_rgba(0,0,0,0.5)] transform-gpu"
    >
      <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center z-20 transition-opacity duration-500">
        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 scale-50 group-hover:scale-100 transition-transform duration-500 ease-[0.16,1,0.3,1]">
          View
        </div>
      </div>
      <motion.img 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        src={img} 
        alt={`Gallery ${idx}`} 
        className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-[0.16,1,0.3,1]"
      />
    </motion.div>
  );
}

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const skewVelocity = useTransform(smoothVelocity, [-1000, 1000], [-3, 3]);

  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24 overflow-hidden relative">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[var(--color-sajjad-charcoal)]/50 rounded-full blur-[200px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Page Header */}
        <div className="mb-24 text-center">
          <TextReveal as="h1" className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-6 drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">
            The <span className="text-[var(--color-sajjad-gold)] drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]">Gallery.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            A visual journey through our craft. Every cut, every detail, perfected.
          </TextReveal>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <VelocityImage 
              key={idx} 
              img={img} 
              idx={idx} 
              skew={skewVelocity} 
              setSelectedImage={setSelectedImage} 
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-4 md:p-12 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute top-8 right-8 text-white/50 hover:text-[var(--color-sajjad-gold)] transition-colors z-50 w-12 h-12 flex items-center justify-center rounded-full border border-white/10 hover:border-[var(--color-sajjad-gold)] bg-black/50"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </motion.button>
            <motion.img
              layoutId={`gallery-image-${GALLERY_IMAGES.indexOf(selectedImage)}`}
              src={selectedImage}
              alt="Selected"
              className="max-w-[90vw] max-h-[90vh] object-contain shadow-[0_0_50px_rgba(0,0,0,1)] rounded-md"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
