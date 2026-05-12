"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TreePine, Sprout, Heart } from "lucide-react";
import { site } from "@/lib/site";

function useCountUp(target: number, inView: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame: number;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration]);
  return value;
}

export function Trees() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp(site.treesPlanted, inView);

  return (
    <section
      id="trees"
      ref={ref}
      className="relative overflow-hidden bg-deep py-24 md:py-32"
    >
      {/* Forest silhouette bg */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-20">
        <svg
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          className="h-full w-full text-moss-light"
        >
          <path
            fill="currentColor"
            d="M0 300 L0 200 L60 140 L100 180 L140 120 L180 170 L220 110 L260 160 L300 130 L340 100 L380 150 L420 80 L460 140 L500 100 L540 60 L580 130 L620 90 L660 150 L700 110 L740 70 L780 130 L820 100 L860 50 L900 120 L940 90 L980 140 L1020 110 L1060 80 L1100 130 L1140 100 L1200 160 L1200 300 Z"
          />
        </svg>
      </div>

      {/* Floating leaves on sides */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-6 top-20 text-moss-light/40 md:left-16"
      >
        <Sprout size={48} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 14, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-8 top-32 text-gold/40 md:right-20"
      >
        <TreePine size={56} />
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-script text-3xl md:text-4xl gold-text">
            наша миссия
          </span>
          <h2 className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl text-cream text-balance">
            Озеленяем город <br className="hidden md:block" />
            вместе с вами
          </h2>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 inline-flex flex-col items-center"
        >
          <div className="relative">
            <div className="absolute inset-0 -m-8 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative flex items-baseline gap-2">
              <span
                className="font-display text-[140px] sm:text-[180px] md:text-[220px] leading-none gold-shimmer tabular-nums"
                aria-label={`${site.treesPlanted} деревьев`}
              >
                {count}
              </span>
              <TreePine
                size={48}
                className="text-gold animate-pulse"
                style={{ animationDuration: "3s" }}
              />
            </div>
          </div>
          <p className="mt-2 font-display text-2xl md:text-3xl text-cream">
            деревьев подарили Бишкеку
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-10 max-w-2xl text-base md:text-lg text-cream/85 text-pretty"
        >
          С каждым визитом в «Лесной» вы становитесь частью истории — мы
          высаживаем деревья на улицах города, чтобы в нём дышалось легче.
          Спасибо, что выбираете нас.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 inline-flex items-center gap-2 text-sm text-cream-muted"
        >
          <Heart size={14} className="text-gold" />
          <span>озеленяй город с нами</span>
          <Heart size={14} className="text-gold" />
        </motion.div>
      </div>
    </section>
  );
}
