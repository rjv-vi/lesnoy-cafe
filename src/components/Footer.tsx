import { Logo } from "./Logo";
import { navLinks, site } from "@/lib/site";
import { MapPin } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="relative bg-deep py-14 border-t border-gold/15">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <Logo size={48} />
              <div>
                <div className="font-display text-2xl tracking-wider gold-text">
                  ЛЕСНОЙ
                </div>
                <div className="text-[10px] uppercase tracking-[0.35em] text-cream-muted">
                  cafe · bar · bishkek
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm text-cream-muted text-pretty">
              {site.tagline}. {site.description}.
            </p>
          </div>

          <div>
            <div className="mb-3 text-[10px] uppercase tracking-[0.3em] text-gold">
              Меню
            </div>
            <ul className="space-y-2 text-sm text-cream/85">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gold-bright transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[10px] uppercase tracking-[0.3em] text-gold">
              Контакты
            </div>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-1 shrink-0 text-gold" />
                {site.address}
              </li>
              <li>{site.hours}</li>
              <li>
                <a
                  href={`tel:+${site.phoneRaw}`}
                  className="hover:text-gold-bright transition-colors"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3 pt-2">
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold hover:text-deep transition-colors"
                >
                  <InstagramIcon size={16} />
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold hover:text-deep transition-colors"
                >
                  <WhatsAppIcon size={16} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-gold/10 pt-6 text-xs text-cream-dim md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} {site.fullName}. Все права защищены.</div>
          <div className="flex items-center gap-2">
            <span className="font-script text-base text-gold">made with love</span>
            <span>·</span>
            <span>озеленяй город с нами</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
