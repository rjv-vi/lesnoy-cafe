"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { site } from "@/lib/site";

const contacts = [
  {
    icon: MapPin,
    title: "Адрес",
    value: site.address,
    href: site.mapUrl,
    extra: "Парковка во дворе",
  },
  {
    icon: Clock,
    title: "Часы работы",
    value: site.hoursShort,
    extra: "Без выходных",
  },
  {
    icon: Phone,
    title: "Телефон",
    value: site.phone,
    href: `tel:+${site.phoneRaw}`,
    extra: "Звонок или WhatsApp",
  },
  {
    icon: InstagramIcon,
    title: "Instagram",
    value: site.instagramHandle,
    href: site.instagram,
    extra: `${site.followers} подписчиков`,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg-soft py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="font-script text-3xl md:text-4xl gold-text">
            контакты
          </span>
          <h2 className="mt-1 font-display text-4xl md:text-5xl text-cream">
            Найдите нас
          </h2>
          <div className="mx-auto mt-5 h-px w-20 bg-gold/60" />
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2px] border border-gold/20 lg:col-span-3"
          >
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[500px]">
              <iframe
                src={site.mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Карта"
                className="grayscale-[60%] contrast-110 brightness-90 saturate-150 hue-rotate-[330deg]"
                style={{ border: 0 }}
              />
            </div>
            <div className="pointer-events-none absolute inset-0 mix-blend-multiply bg-gradient-to-br from-deep/30 via-transparent to-deep/30" />
          </motion.div>

          {/* Contact list */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-3 lg:col-span-2"
          >
            {contacts.map((c, idx) => {
              const inner = (
                <>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-deep/50">
                    <c.icon size={20} className="text-gold" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-[0.25em] text-cream-dim">
                      {c.title}
                    </div>
                    <div className="mt-0.5 font-display text-xl text-cream truncate">
                      {c.value}
                    </div>
                    {c.extra && (
                      <div className="mt-0.5 text-xs text-cream-muted">
                        {c.extra}
                      </div>
                    )}
                  </div>
                </>
              );
              const cls =
                "flex items-center gap-4 rounded-[2px] border border-gold/15 bg-deep/40 p-4 transition-all hover:border-gold/40 hover:bg-deep/60";
              return c.href ? (
                <motion.a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={cls}
                >
                  {inner}
                </motion.a>
              ) : (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={cls}
                >
                  {inner}
                </motion.div>
              );
            })}

            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-3 rounded-full bg-gold py-4 text-deep font-semibold uppercase tracking-wider transition-transform hover:scale-[1.01]"
            >
              <WhatsAppIcon size={18} />
              Написать в WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
