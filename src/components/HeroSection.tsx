"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Dynamic import — no SSR for Three.js
const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0a0a0f] -z-10" />,
});

const ROLES = ["Web Developer", "IoT Enthusiast", "React Developer", "TypeScript Lover"];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.substring(0, displayed.length + 1)), 90);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.substring(0, displayed.length - 1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden" style={{ isolation: "isolate" }}>
      {/* 3D Background — rendered first in DOM so it's naturally behind content */}
      <div className="absolute inset-0" style={{ zIndex: 0 }}>
        <HeroCanvas />
      </div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/80 via-transparent to-[#0a0a0f]/20 pointer-events-none" style={{ zIndex: 1 }} />

      {/* Content */}
      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6366f1]/40 bg-[#6366f1]/10 text-sm text-[#818cf8] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-6xl md:text-8xl font-bold font-heading leading-none mb-5 tracking-tight"
          >
            Fitrah{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366f1] via-[#818cf8] to-[#06b6d4]">
              Maulana
            </span>
          </motion.h1>

          {/* Typewriter Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex items-center gap-2 text-xl md:text-2xl text-white/70 font-medium mb-8 h-9"
          >
            <span className="text-[#06b6d4]">&gt;</span>
            <span>{displayed}</span>
            <span className="w-0.5 h-6 bg-[#06b6d4] animate-pulse" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-white/55 text-lg leading-relaxed mb-10 max-w-lg"
          >
            Mahasiswa Teknik Informatika yang membangun pengalaman web modern
            dan solusi IoT inovatif menggunakan React, TypeScript &amp; Supabase.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-[#6366f1] to-[#818cf8] text-white font-semibold text-sm overflow-hidden shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_45px_rgba(99,102,241,0.6)] transition-shadow"
            >
              <span className="relative z-10">View Projects</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#4f46e5] to-[#6366f1] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white/90 font-semibold text-sm transition-colors"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[#6366f1] to-transparent"
        />
      </motion.div>
    </section>
  );
}
