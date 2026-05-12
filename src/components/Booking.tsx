"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, User, Phone, Send } from "lucide-react";
import { site } from "@/lib/site";

const today = () => {
  const d = new Date();
  return d.toISOString().split("T")[0];
};

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: today(),
    time: "19:00",
    guests: "2",
    comment: "",
  });

  const handle = (k: keyof typeof form, v: string) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Здравствуйте! Хочу забронировать стол в «Лесном»:\n\n` +
        `👤 Имя: ${form.name || "—"}\n` +
        `📞 Телефон: ${form.phone || "—"}\n` +
        `📅 Дата: ${form.date}\n` +
        `🕖 Время: ${form.time}\n` +
        `👥 Гостей: ${form.guests}\n` +
        (form.comment ? `💬 Комментарий: ${form.comment}\n` : "") +
        `\nПодтвердите, пожалуйста, бронь.`
    );
    window.open(`https://wa.me/${site.phoneRaw}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-bg py-24 md:py-32"
    >
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-moss/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="font-script text-3xl md:text-4xl gold-text">
            бронирование
          </span>
          <h2 className="mt-1 font-display text-4xl md:text-5xl text-cream text-balance">
            Забронируйте стол за минуту
          </h2>
          <div className="mx-auto mt-5 h-px w-20 bg-gold/60" />
          <p className="mx-auto mt-5 max-w-lg text-cream-muted">
            Заполните форму — мы откроем WhatsApp с готовым сообщением, вам
            останется только подтвердить.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={onSubmit}
          className="mt-12 rounded-[3px] border border-gold/20 bg-bg-soft/50 p-6 backdrop-blur-md md:p-10"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              icon={<User size={16} />}
              label="Имя"
              type="text"
              placeholder="Ваше имя"
              value={form.name}
              onChange={(v) => handle("name", v)}
              required
            />
            <Field
              icon={<Phone size={16} />}
              label="Телефон"
              type="tel"
              placeholder="+996 555 ..."
              value={form.phone}
              onChange={(v) => handle("phone", v)}
              required
            />
            <Field
              icon={<Calendar size={16} />}
              label="Дата"
              type="date"
              value={form.date}
              onChange={(v) => handle("date", v)}
              min={today()}
              required
            />
            <Field
              icon={<Clock size={16} />}
              label="Время"
              type="time"
              value={form.time}
              onChange={(v) => handle("time", v)}
              required
            />
            <div className="md:col-span-2">
              <FieldGuests
                value={form.guests}
                onChange={(v) => handle("guests", v)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-cream-muted">
                Комментарий <span className="text-cream-dim">(необязательно)</span>
              </label>
              <textarea
                value={form.comment}
                onChange={(e) => handle("comment", e.target.value)}
                rows={3}
                placeholder="День рождения, особые пожелания, аллергии..."
                className="w-full resize-none rounded-[2px] border border-gold/20 bg-deep/40 px-4 py-3 text-cream placeholder:text-cream-dim/60 outline-none transition-colors focus:border-gold"
              />
            </div>
          </div>

          <button
            type="submit"
            className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-gold py-4 text-deep font-semibold uppercase tracking-wider transition-all hover:scale-[1.01] hover:shadow-glow"
          >
            <span>Отправить в WhatsApp</span>
            <Send
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
          <p className="mt-3 text-center text-xs text-cream-muted">
            Нажимая, вы открываете чат с нашим администратором
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  icon,
  label,
  type,
  placeholder,
  value,
  onChange,
  required,
  min,
}: {
  icon: React.ReactNode;
  label: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  min?: string;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-cream-muted">
        <span className="text-gold">{icon}</span>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        min={min}
        className="w-full rounded-[2px] border border-gold/20 bg-deep/40 px-4 py-3 text-cream placeholder:text-cream-dim/60 outline-none transition-colors focus:border-gold [color-scheme:dark]"
      />
    </div>
  );
}

function FieldGuests({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const num = parseInt(value, 10);
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-cream-muted">
        <span className="text-gold">
          <Users size={16} />
        </span>
        Количество гостей
      </label>
      <div className="flex items-center gap-3 rounded-[2px] border border-gold/20 bg-deep/40 px-2 py-2">
        <button
          type="button"
          onClick={() => onChange(String(Math.max(1, num - 1)))}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold/10"
          aria-label="меньше"
        >
          −
        </button>
        <div className="flex-1 text-center font-display text-2xl text-cream tabular-nums">
          {value} {num === 1 ? "гость" : num < 5 ? "гостя" : "гостей"}
        </div>
        <button
          type="button"
          onClick={() => onChange(String(Math.min(20, num + 1)))}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold/10"
          aria-label="больше"
        >
          +
        </button>
      </div>
    </div>
  );
}
