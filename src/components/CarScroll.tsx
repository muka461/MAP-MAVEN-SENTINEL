"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";

const FRAME_COUNT = 200;

const CarScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [1, FRAME_COUNT]);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, "0");
        img.src = `/frames/ezgif-frame-${paddedIndex}.jpg`;

        img.onload = () => {
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
          if (loadedCount === FRAME_COUNT) {
            setIsLoading(false);
          }
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, []);

  // Draw to canvas
  useEffect(() => {
    const render = () => {
      const index = Math.floor(frameIndex.get());
      if (images[index - 1] && canvasRef.current) {
        const context = canvasRef.current.getContext("2d");
        if (context) {
          const img = images[index - 1];

          // Clear canvas
          context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

          // Calculate object-fit: contain logic for canvas
          const canvasWidth = canvasRef.current.width;
          const canvasHeight = canvasRef.current.height;
          const imgWidth = img.width;
          const imgHeight = img.height;

          const ratio = Math.min(canvasWidth / imgWidth, canvasHeight / imgHeight);
          const newWidth = imgWidth * ratio;
          const newHeight = imgHeight * ratio;
          const x = (canvasWidth - newWidth) / 2;
          const y = (canvasHeight - newHeight) / 2;

          context.drawImage(img, x, y, newWidth, newHeight);
        }
      }
    };

    const unsubscribe = frameIndex.on("change", render);
    // Initial render
    if (!isLoading) render();

    return () => unsubscribe();
  }, [frameIndex, images, isLoading]);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#050505]">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white">
          <div className="mb-4 text-4xl font-bold tracking-tighter uppercase text-center">MAP MAVEN<br /><span className="text-white/40">SENTINEL</span></div>
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${loadProgress}%` }}
            />
          </div>
          <div className="mt-2 text-white/40 text-sm tabular-nums">Loading Sequence: {loadProgress}%</div>
        </div>
      )}

      {/* Sticky Canvas */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full pointer-events-none"
        />

        {/* Text Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          {/* 0% - Title */}
          <Section progress={scrollYProgress} range={[0, 0.2]} className="flex items-center justify-center h-full">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-center uppercase">
              Map Maven.<br />
              <span className="text-white/40 text-4xl md:text-6xl italic">Sentinel.</span>
            </h1>
          </Section>

          {/* 30% - Precision */}
          <Section progress={scrollYProgress} range={[0.25, 0.45]} className="flex items-center justify-start h-full px-10 md:px-20">
            <div className="max-w-md">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-4">Precision<br />Engineering.</h2>
              <p className="text-white/60 text-lg md:text-xl">Every part meticulously crafted for ultimate performance and stability.</p>
            </div>
          </Section>

          {/* 60% - Titanium */}
          <Section progress={scrollYProgress} range={[0.55, 0.75]} className="flex items-center justify-end h-full px-10 md:px-20">
            <div className="max-w-md text-right">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-4">Titanium<br />Body.</h2>
              <p className="text-white/60 text-lg md:text-xl">Unmatched strength. Uncompromising durability. The soul of a machine.</p>
            </div>
          </Section>

          {/* 90% - CTA */}
          <Section progress={scrollYProgress} range={[0.85, 1]} className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-8">Go anywere.</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full pointer-events-auto"
              >
                Reserve Yours Today
              </motion.button>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ children, progress, range, className }: { children: React.ReactNode, progress: any, range: [number, number], className?: string }) => {
  const opacity = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [20, 0, 0, -20]);

  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
};

export default CarScroll;
