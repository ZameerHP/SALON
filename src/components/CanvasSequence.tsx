"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FRAME_COUNT = 300;

export default function CanvasSequence({ children }: { children?: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(0);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoaded(loadedCount);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Setup GSAP and Canvas drawing
  useEffect(() => {
    if (loaded < FRAME_COUNT || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Handle Resize to match object-fit: cover behavior
    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img) return;

      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
      );
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-render current frame after resize
      const trigger = ScrollTrigger.getById("sequence-trigger");
      if (trigger) {
        const progress = trigger.progress;
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.floor(progress * FRAME_COUNT))
        );
        renderFrame(frameIndex);
      } else {
        renderFrame(0);
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // Initial render

    // GSAP ScrollTrigger to scrub frames
    const frameObj = { frame: 0 };
    
    const tl = gsap.timeline({
      scrollTrigger: {
        id: "sequence-trigger",
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0, // 0 for exact sync, small number (e.g. 0.5) for slight smoothing but user requested no lag
      },
    });

    tl.to(frameObj, {
      frame: FRAME_COUNT - 1,
      snap: "frame",
      ease: "none",
      onUpdate: () => {
        renderFrame(frameObj.frame);
      },
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      ScrollTrigger.getAll().forEach(t => t.kill());
      tl.kill();
    };
  }, [loaded, images]);

  return (
    <div ref={containerRef} className="relative w-full h-[600vh]">
      {/* Loading Overlay */}
      {loaded < FRAME_COUNT && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-[var(--color-sajjad-gold)]">
          <div className="text-xl font-light tracking-widest uppercase mb-4">
            Loading Experience
          </div>
          <div className="w-64 h-[1px] bg-white/20 relative overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-[var(--color-sajjad-gold)] transition-all duration-300 ease-out"
              style={{ width: `${(loaded / FRAME_COUNT) * 100}%` }}
            />
          </div>
          <div className="mt-4 text-xs tracking-widest text-white/50">
            {Math.round((loaded / FRAME_COUNT) * 100)}%
          </div>
        </div>
      )}

      {/* Pinned Canvas */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" /> {/* Dark Cinematic Overlay */}
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
      </div>
      
      {/* Scrollable Overlay Scenes */}
      <div className="absolute top-0 left-0 w-full h-full z-20 pointer-events-none flex flex-col">
        {children}
      </div>
    </div>
  );
}
