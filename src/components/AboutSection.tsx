"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import aboutPhoto from "../../assets/image.png";

export default function AboutSection() {
  const stats = [
    { label: "Projects Completed", value: "10+" },
    { label: "Technologies", value: "15+" },
    { label: "Years Experience", value: "1+" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-5/12 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-primary/30 p-2 glass">
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={aboutPhoto}
                  alt="Fitrah Maulana"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 256px, 320px"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -z-10 -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute -z-10 -bottom-4 -right-4 w-32 h-32 bg-secondary/20 rounded-full blur-xl"></div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-7/12"
          >
            <h3 className="text-2xl font-heading font-bold mb-4 text-foreground/90">
              Web Developer & IoT Enthusiast
            </h3>
            <p className="text-foreground/70 leading-relaxed mb-6 text-lg">
              Saya adalah Mahasiswa Teknik Informatika yang memiliki fokus kuat pada bidang Web Development dan Internet of Things (IoT). Saya berpengalaman dalam membangun aplikasi modern menggunakan React, Next.js, TypeScript, serta integrasi database dengan Supabase.
            </p>
            <p className="text-foreground/70 leading-relaxed mb-8 text-lg">
              Selain pengembangan web, saya juga antusias dalam merancang dan mengimplementasikan sistem IoT, mengawinkan perangkat keras (seperti ESP8266/ESP32) dengan antarmuka web yang interaktif.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass p-4 rounded-xl text-center border-t border-white/5"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-xs md:text-sm text-foreground/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
