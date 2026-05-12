"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { gallery } from "@/lib/gallery";
import { site } from "@/lib/site";
import { InstagramIcon } from "./BrandIcons";

function GalleryTile({
  src,
  alt,
  index,
  className,
}: {
  src: string;
  alt: string;
  index: number;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const direction = index % 2 === 0 ? -1 : 1;
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${direction * 12}%`]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-[2px] ${className}`}
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.div>
  );
}

export function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-bg-soft py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="font-script text-3xl md:text-4xl gold-text">
              атмосфера
            </span>
            <h2 className="mt-1 font-display text-4xl md:text-5xl text-cream">
              Загляните к нам в гости
            </h2>
            <div className="mt-4 h-px w-20 bg-gold/60" />
          </div>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cream-muted hover:text-gold-bright transition-colors"
          >
            <InstagramIcon size={16} />
            больше в {site.instagramHandle}
          </a>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
          <GalleryTile
            src={gallery[0].src}
            alt={gallery[0].alt}
            index={0}
            className="col-span-2 row-span-2 aspect-square md:aspect-auto md:h-full"
          />
          <GalleryTile
            src={gallery[1].src}
            alt={gallery[1].alt}
            index={1}
            className="aspect-square"
          />
          <GalleryTile
            src={gallery[2].src}
            alt={gallery[2].alt}
            index={2}
            className="aspect-square"
          />
          <GalleryTile
            src={gallery[3].src}
            alt={gallery[3].alt}
            index={3}
            className="aspect-square"
          />
          <GalleryTile
            src={gallery[4].src}
            alt={gallery[4].alt}
            index={4}
            className="aspect-square"
          />
          <GalleryTile
            src={gallery[5].src}
            alt={gallery[5].alt}
            index={5}
            className="col-span-2 aspect-[2/1]"
          />
          <GalleryTile
            src={gallery[6].src}
            alt={gallery[6].alt}
            index={6}
            className="aspect-square"
          />
          <GalleryTile
            src={gallery[7].src}
            alt={gallery[7].alt}
            index={7}
            className="aspect-square"
          />
        </div>
      </div>
    </section>
  );
}
