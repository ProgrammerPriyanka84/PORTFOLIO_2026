"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download } from "lucide-react";

export default function Overlay() {
  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"]
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.55], [100, -100]);

  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.85], [100, -100]);
  const heroImageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.35], [0.95, 0.9, 0.55]);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 flex flex-col items-center">
      <motion.div
        style={{ opacity: heroImageOpacity, scale: heroImageScale }}
        className="absolute inset-0 overflow-hidden"
      >
        <Image
          src="/sequence/priyanka.png"
          alt="Priyanka Dutta professional portrait"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#121212]/85"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.16),transparent_48%)]"></div>
      </motion.div>

      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute top-[35vh] w-full px-6 flex flex-col items-center justify-center text-center z-10"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.65)]">Priyanka Dutta.</h1>
        <p className="text-lg md:text-2xl font-light tracking-wide text-orange-300 max-w-3xl leading-relaxed drop-shadow-[0_3px_14px_rgba(0,0,0,0.7)]">
          2nd Year Diploma Student · Electronic & Telecommunication Engineering · Future Focus: Data Science & AI
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute top-[40vh] w-full px-10 md:px-32 flex flex-col items-start justify-center z-10"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-xl leading-tight text-white mb-2 drop-shadow-[0_3px_18px_rgba(0,0,0,0.75)]">
          Building strong fundamentals today.
        </h2>
        <p className="text-xl text-orange-300 font-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
          Targeting Data Science in AI.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute top-[40vh] w-full px-10 md:px-32 flex flex-col items-end justify-center text-right z-10"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-xl leading-tight text-white mb-6 drop-shadow-[0_3px_18px_rgba(0,0,0,0.75)]">
          Internship → Engineering Skills → AI Career Path.
        </h2>
      </motion.div>

      {/* Floating Badges */}
      <div className="absolute bottom-6 left-4 md:bottom-10 md:left-10 pointer-events-auto">
        <div className="flex items-center gap-3 bg-black/50 backdrop-blur-md border border-orange-500/30 px-5 py-3 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.15)] hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-all duration-300 max-w-[calc(100vw-2rem)] md:max-w-none">
          <div className="relative flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500"></span>
          </div>
          <span className="text-xs md:text-sm font-medium text-white/95">Open to Internship Roles · Embedded Systems · Data Science</span>
        </div>
      </div>

      <div className="absolute bottom-28 right-4 md:bottom-10 md:right-10 pointer-events-auto cursor-pointer">
        <a 
          href="/sequence/cv/priyanka_dutta_cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download="priyanka_dutta_cv.pdf"
          className="group flex items-center gap-2 bg-black/30 backdrop-blur-md border-[1.5px] border-white/70 text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
        >
          <span className="text-sm font-semibold tracking-wide">Download CV</span>
          <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
