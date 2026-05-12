"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Wine, Award } from "lucide-react";
import { site } from "@/lib/site";

const stats = [
  { icon: Leaf, value: site.treesPlanted, label: "деревьев подарили городу" },
  { icon: Award, value: site.awards, label: "наша награда 2024" },
  { icon: Wine, value: "8 лет", label: "история кафе-бара" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-bg py-24 md:py-36">
      {/* Decorative bg */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-moss/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=1200&q=80"
              alt="Атмосфера Лесного"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          </div>
          {/* Floating mini photo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute -bottom-8 -right-4 hidden h-40 w-32 overflow-hidden rounded-[2px] border-4 border-bg shadow-card md:block lg:h-52 lg:w-40"
          >
            <Image
              src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=600&q=80"
              alt="Зелень в интерьере"
              fill
              sizes="200px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <span className="font-script text-3xl md:text-4xl gold-text">
            наша история
          </span>
          <h2 className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-cream text-balance">
            Кусочек леса <br className="hidden md:block" />в центре города
          </h2>
          <div className="mt-6 h-px w-20 bg-gold/60" />
          <p className="mt-6 text-base md:text-lg text-cream/85 text-pretty">
            Мы создали место, где живые растения встречают вас на пороге, а
            каждое блюдо рассказывает историю европейской кухни — с уважением к
            традициям и любовью к экспериментам.
          </p>
          <p className="mt-4 text-base text-cream-muted text-pretty">
            Здесь готовят медленно, подают красиво и говорят тише — потому что
            в лесу ведь всегда так.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 md:gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="rounded-[2px] border border-gold/20 bg-bg-soft/40 px-3 py-4 text-center backdrop-blur-sm md:px-4 md:py-5"
              >
                <s.icon className="mx-auto mb-2 text-gold" size={20} />
                <div className="font-display text-2xl md:text-3xl gold-text">
                  {s.value}
                </div>
                <div className="mt-1 text-[10px] md:text-xs uppercase tracking-wider text-cream-muted leading-tight">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
