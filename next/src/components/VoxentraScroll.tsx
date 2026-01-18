"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useTransform, MotionValue, useMotionValue } from "framer-motion";

const TOTAL_FRAMES = 40;
const FRAME_PATH = "/allFrames/ezgif-frame-";

interface TextOverlay {
  start: number;
  end: number;
  title: string;
  subtitle: string;
}

const textOverlays: TextOverlay[] = [
  { start: 0, end: 0.25, title: "Voxentra.ai", subtitle: "Train the Conversation." },
  { start: 0.25, end: 0.5, title: "Real-Time Voice AI", subtitle: "Speak. Learn. Transform." },
  { start: 0.5, end: 0.75, title: "Structured Performance Metrics", subtitle: "Every word. Every pause. Analyzed." },
  { start: 0.75, end: 1, title: "Measure the Transformation", subtitle: "Data-driven conversation mastery." },
];

export default function VoxentraScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isLocked, setIsLocked] = useState(true);
  
  const scrollYProgress = useMotionValue(0);
  const accumulatedScroll = useRef(0);

  /* Handle scroll hijacking */
  useEffect(() => {
    if (!imagesLoaded) return;

const handleWheel = (e: WheelEvent) => {
  e.preventDefault();

  // Accumulate scroll delta (positive = scroll down, negative = scroll up)
  accumulatedScroll.current += e.deltaY;

  // Calculate progress based on accumulated scroll
  const scrollPerFrame = 100; // pixels per frame (adjust for sensitivity)
  const maxScroll = TOTAL_FRAMES * scrollPerFrame;
  
  // Clamp accumulated scroll between 0 and maxScroll
  accumulatedScroll.current = Math.max(0, Math.min(maxScroll, accumulatedScroll.current));
  
  const progress = accumulatedScroll.current / maxScroll;

  scrollYProgress.set(progress);

  const frameIndex = Math.min(Math.floor(progress * TOTAL_FRAMES), TOTAL_FRAMES - 1);
  setCurrentFrame(frameIndex);

  // Lock/unlock based on position
  if (progress >= 1) {
    setIsLocked(false);
  } else if (progress < 1) {
    setIsLocked(true);
  }
};

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [imagesLoaded, scrollYProgress]);

  /* preload frames */
  useEffect(() => {
    const load = async () => {
      const promises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
        return new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          const num = String(i + 1).padStart(3, "0");
          img.src = `${FRAME_PATH}${num}.jpg`;
          
          img.onload = () => {
            setLoadingProgress((p) => p + 1);
            resolve(img);
          };
          
          img.onerror = () => {
            console.error('Failed to load:', img.src);
            reject(new Error(`Failed to load ${img.src}`));
          };
        });
      });

      try {
        const loaded = await Promise.all(promises);
        setImages(loaded);
        setImagesLoaded(true);
      } catch (error) {
        console.error('Error loading images:', error);
      }
    };

    load();
  }, []);

  /* canvas render */
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const img = images[currentFrame];
      
      if (!img) return;

      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      const canvasAspect = w / h;
      const imgAspect = img.width / img.height;

      let dw, dh, ox, oy;

      if (canvasAspect > imgAspect) {
        dw = w;
        dh = (img.height / img.width) * w;
        ox = 0;
        oy = (h - dh) / 2;
      } else {
        dh = h;
        dw = (img.width / img.height) * h;
        ox = (w - dw) / 2;
        oy = 0;
      }

      ctx.drawImage(img, ox, oy, dw, dh);
    };

    render();

    window.addEventListener("resize", render);
    return () => {
      window.removeEventListener("resize", render);
    };
  }, [imagesLoaded, images, currentFrame]);

  if (!imagesLoaded) {
    return (
      <div className="relative h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <div className="mb-6 h-1 w-64 overflow-hidden rounded-full bg-white/10 mx-auto">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300"
              style={{ width: `${(loadingProgress / TOTAL_FRAMES) * 100}%` }}
            />
          </div>
          <p className="font-mono text-sm tracking-wider text-white/40">
            Loading Experience... {Math.round((loadingProgress / TOTAL_FRAMES) * 100)}%
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-screen bg-[#050505]">
      <div className="fixed top-0 left-0 right-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative text-center px-4">
            {textOverlays.map((overlay, i) => (
              <OverlayItem
                key={i}
                overlay={overlay}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* Frame indicator */}
        <div className="pointer-events-none absolute bottom-8 right-8 text-white/40 font-mono text-sm">
          Frame {currentFrame + 1} / {TOTAL_FRAMES}
        </div>
      </div>
    </div>
  );
}

/* ---------------- OPACITY HOOK ---------------- */

function OverlayItem({
  overlay,
  progress,
}: {
  overlay: TextOverlay;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, (p) => {
    const range = overlay.end - overlay.start;
    const fadeInEnd = overlay.start + range * 0.2;
    const fadeOutStart = overlay.end - range * 0.2;

    if (p < overlay.start) return 0;
    if (p < fadeInEnd) return (p - overlay.start) / (fadeInEnd - overlay.start);
    if (p < fadeOutStart) return 1;
    if (p < overlay.end)
      return 1 - (p - fadeOutStart) / (overlay.end - fadeOutStart);
    return 0;
  });

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      style={{ opacity }}
    >
      <h2 className="mb-4 text-5xl md:text-6xl font-bold text-white/90">
        {overlay.title}
      </h2>
      <p className="text-lg md:text-xl text-white/60">
        {overlay.subtitle}
      </p>
    </motion.div>
  );
}