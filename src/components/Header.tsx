"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-deep/85 backdrop-blur-md border-b border-gold/15"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8 md:py-4">
          <a
            href="#top"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <Logo size={42} />
            <div className="leading-tight">
              <div className="font-display text-xl md:text-2xl tracking-wider gold-text">
                ЛЕСНОЙ
              </div>
              <div className="hidden sm:block text-[10px] uppercase tracking-[0.35em] text-cream-muted">
                cafe · bar · bishkek
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cream/85 transition-colors hover:text-gold-bright"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#booking"
              className="hidden md:inline-flex items-center justify-center rounded-full border border-gold/60 px-5 py-2 text-sm font-medium text-gold-bright transition-all hover:bg-gold hover:text-deep"
            >
              Забронировать
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Открыть меню"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-bright"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay — must be a SIBLING of <header>, not its child.
          Otherwise the header's backdrop-blur (which creates a containing
          block via the `filter` CSS rule) would clip the fixed overlay to
          the header's own height after scrolling. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-deep lg:hidden"
          >
            {/* Solid background layer — guaranteed full viewport even
                if backdrop-filter is unsupported by the browser. */}
            <div className="absolute inset-0 bg-deep/95 backdrop-blur-xl" />

            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between px-5 py-3">
                <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-3">
                  <Logo size={40} />
                  <span className="font-display text-2xl tracking-wider gold-text">ЛЕСНОЙ</span>
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Закрыть меню"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold-bright"
                >
                  <X size={20} />
                </button>
              </div>
              <motion.nav
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex flex-1 flex-col items-center justify-center gap-7 px-6"
              >
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + idx * 0.05 }}
                    className="font-display text-3xl tracking-wide text-cream hover:text-gold-bright"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href={site.whatsapp}
                  onClick={() => setOpen(false)}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 rounded-full bg-gold px-8 py-3 text-deep font-semibold"
                >
                  Написать в WhatsApp
                </motion.a>
                <p className="mt-2 text-sm text-cream-muted">{site.hours}</p>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
