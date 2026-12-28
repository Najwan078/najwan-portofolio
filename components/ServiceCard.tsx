"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Service } from "@/lib/data";
import { contact } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";

export default function ServiceCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  const { lang } = useLanguage();
  const tr = t[lang].services;

  const name = lang === "en" && service.nameEn ? service.nameEn : service.name;
  const description = lang === "en" && service.descriptionEn ? service.descriptionEn : service.description;
  const deliverables = lang === "en" && service.deliverablesEn ? service.deliverablesEn : service.deliverables;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="group grid md:grid-cols-12 gap-6 md:gap-8 py-9 md:py-11 px-4 -mx-4 rounded-xl transition-colors duration-200 hover:bg-[#141E35]/70 items-start"
    >
      {/* Left: package name & price */}
      <div className="md:col-span-4">
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-mist-100 group-hover:text-gold-400 transition-colors">
          {name}
        </h3>
        <p className="mt-2 font-body text-lg font-semibold text-gold-400 tabular-nums">
          {service.price}
        </p>
      </div>

      {/* Middle: description & deliverables */}
      <div className="md:col-span-5">
        <p className="text-sm sm:text-base text-mist-300 leading-relaxed mb-5">
          {description}
        </p>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
          {deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2.5 text-sm text-mist-100/90">
              <Check size={15} className="text-gold-400 mt-1 shrink-0" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: action */}
      <div className="md:col-span-3 flex md:justify-end md:pt-1">
        <a
          href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
            lang === "en"
              ? `Hi Najwan, I am interested in the "${name}" package`
              : `Halo Najwan, saya tertarik dengan paket "${name}"`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-mist-100 hover:border-gold-400 hover:bg-gold-500 hover:text-ink-950 transition-colors whitespace-nowrap"
        >
          {tr.cta}
        </a>
      </div>
    </motion.div>
  );
}
