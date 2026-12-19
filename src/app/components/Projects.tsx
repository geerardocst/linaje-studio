"use client";

import Link from "next/link";
import { projectsData } from "@/app/data/projectsData";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

// COMPONENTE DE VIDEO OPTIMIZADO PARA SAFARI / CHROME MOBILE
function MobileVideo({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (err) {
        console.log("Autoplay bloqueado por el sistema", err);
      }
    };

    playVideo();
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      webkit-playsinline="true"
      x5-playsinline="true"
      preload="auto"
      className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
    />
  );
}

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  const carouselData = [...projectsData, ...projectsData];
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent) => {
    if (containerRef.current && e.deltaY !== 0) {
      containerRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <section
      id="trabajos"
      className="relative w-full bg-[#FFFFFF] text-[#111111] py-20 md:py-32 overflow-hidden flex flex-col justify-center"
    >
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 mb-8 md:mb-16 select-none">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-none text-[#111111]"
        >
          NUESTROS TRABAJOS
          <span className="text-[#CCFF00]">✺</span>
        </motion.h2>
      </div>

      <div
        ref={containerRef}
        onWheel={handleWheel}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="w-full overflow-x-auto scrollbar-none flex items-center cursor-grab active:cursor-grabbing select-none"
        style={{
          WebkitOverflowScrolling: "touch",
        }}
      >
        <motion.div
          className="flex gap-6 md:gap-8 min-w-max px-6 md:px-12 py-4"
          animate={{
            x: isPaused ? undefined : ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 30,
            repeat: Infinity,
          }}
        >
          {carouselData.map((project, index) => (
            <motion.div
              key={`${project.slug}-${index}`}
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.65,
                ease: easeOut,
                delay: (index % projectsData.length) * 0.08,
              }}
              className="flex-shrink-0 w-[75vw] sm:w-[320px] md:w-[380px]"
            >
              <Link
                href={`/work/${project.slug}`}
                className="group block w-full"
                draggable={false}
              >
                {/* Tarjeta Visual */}
                <div className="w-full aspect-[9/12] bg-[#F5F5F2] rounded-3xl overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.08)] relative border border-black/10 group-hover:border-[#CCFF00] transition-all duration-500">
                  {project.thumbnail.endsWith(".mp4") ? (
                    <MobileVideo
                      src={project.thumbnail}
                      poster={project.heroImage}
                    />
                  ) : (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                    />
                  )}
                </div>

                {/* Textos descriptivos en negro */}
                <div className="mt-4 px-1">
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-black/50 mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tighter leading-tight text-[#111111] group-hover:opacity-60 transition-opacity">
                    {project.highlightedWord
                      ? `${project.title} ${project.highlightedWord}`
                      : project.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}