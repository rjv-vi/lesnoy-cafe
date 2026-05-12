"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, MapPin, Clock } from "lucide-react";
import { Leaves } from "./Leaves";
import { site } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-deep"
    >
      {/* Background image with parallax */}
      <motion.div style={{ scale, y: y1 }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2400&q=80"
          alt="Уютный интерьер кафе Лесной"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep/70 via-deep/55 to-deep" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      <Leaves count={18} />

      {/* Content */}
      <motion.div
        style={{ y: y2, opacity }}
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-5 text-center md:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-5 flex items-center gap-3 text-cream-muted"
        >
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-xs md:text-sm uppercase tracking-[0.4em]">
            est. Bishkek
          </span>
          <span className="h-px w-10 bg-gold/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="font-display text-[64px] sm:text-[88px] md:text-[140px] lg:text-[180px] leading-[0.95] tracking-tight gold-shimmer"
        >
          Лесной
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-5 max-w-2xl text-base sm:text-lg md:text-xl text-cream/85 text-balance"
        >
          {site.tagline}. Авторская европейская кухня в самом сердце города —
          там, где растут деревья и оживают вечера.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#menu"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-wider text-deep transition-transform hover:scale-[1.02]"
          >
            <span className="relative z-10">Открыть меню</span>
            <span className="absolute inset-0 bg-gradient-to-r from-gold-bright via-gold to-gold-bright opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-full border border-gold/60 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-gold-bright transition-colors hover:bg-gold/15"
          >
            Забронировать стол
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-xs sm:text-sm text-cream-muted"
        >
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-gold" />
            {site.addressShort}
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/60 sm:inline-block" />
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-gold" />
            {site.hoursShort}
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream-muted"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
          <ArrowDown size={16} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
