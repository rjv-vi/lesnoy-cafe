"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { menu } from "@/lib/menu";

const tagStyles: Record<string, string> = {
  вег: "bg-moss/40 text-cream border-moss-light/40",
  веган: "bg-moss/40 text-cream border-moss-light/40",
  хит: "bg-gold/20 text-gold-bright border-gold/40",
};

export function MenuSection() {
  const [active, setActive] = useState(menu[0].id);
  const activeCategory = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="relative bg-deep py-24 md:py-32 grain">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="font-script text-3xl md:text-4xl gold-text">
            наше меню
          </span>
          <h2 className="mt-1 font-display text-4xl md:text-6xl text-cream">
            Что приготовить для вас?
          </h2>
          <div className="mx-auto mt-5 h-px w-24 bg-gold/60" />
          <p className="mx-auto mt-5 max-w-xl text-cream-muted">
            Авторская европейская кухня. Сезонные продукты, локальные поставщики,
            много зелени.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mt-12 flex justify-start overflow-x-auto scrollbar-hide md:justify-center">
          <div className="inline-flex gap-2 md:gap-3 px-1">
            {menu.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`relative whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                  active === cat.id
                    ? "border-gold text-deep"
                    : "border-gold/30 text-cream/80 hover:border-gold/60 hover:text-cream"
                }`}
              >
                {active === cat.id && (
                  <motion.span
                    layoutId="active-tab"
                    transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                    className="absolute inset-0 rounded-full bg-gold"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active category content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35 }}
            className="mt-12"
          >
            <p className="mb-8 text-center font-script text-2xl text-gold-bright">
              {activeCategory.subtitle}
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {activeCategory.items.map((item, idx) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="group relative overflow-hidden rounded-[2px] border border-gold/15 bg-bg-soft/60 backdrop-blur-sm transition-all hover:border-gold/50 hover:shadow-glow"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent" />

                    {item.tags && (
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wider backdrop-blur-md ${
                              tagStyles[tag] ?? "bg-bg/60 text-cream border-gold/30"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl leading-tight text-cream">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-display text-lg text-gold-bright">
                        {item.price}
                        <span className="ml-0.5 text-xs text-cream-muted">с</span>
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-cream-muted text-pretty">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="mt-12 text-center text-sm text-cream-muted">
          Полное меню — в кафе или по{" "}
          <a
            href="#booking"
            className="text-gold-bright underline-offset-4 hover:underline"
          >
            запросу к официанту
          </a>
        </p>
      </div>
    </section>
  );
}
