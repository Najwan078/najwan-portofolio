"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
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

  // 3D tilt + zoom on hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 260, damping: 26 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 260, damping: 26 });
  const scale = useSpring(1, { stiffness: 300, damping: 24 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    scale.set(1.03);
  }
  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    scale.set(1);
  }

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.55, delay, ease: "easeOut" }}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative card-solid rounded-2xl p-7 flex flex-col cursor-default overflow-hidden transition-colors duration-300 hover:border-gold-400/40"
      >
        {/* top gold accent line on hover */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <h3 className="font-display font-semibold text-lg text-mist-100 mb-1">{name}</h3>
        <p className="text-2xl font-display font-bold text-gold-400 mb-4">{service.price}</p>
        <p className="text-sm text-mist-400 leading-relaxed mb-6">{description}</p>

        <ul className="space-y-2.5 mb-8 flex-1">
          {deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm text-mist-300">
              <Check size={16} className="text-gold-400 mt-0.5 shrink-0" />
              {d}
            </li>
          ))}
        </ul>

        <a
          href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
            lang === "en"
              ? `Hi Najwan, I am interested in the "${name}" package`
              : `Halo Najwan, saya tertarik dengan paket "${name}"`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-mist-100 hover:border-gold-400/60 hover:text-gold-400 transition-colors"
        >
          {tr.cta}
        </a>
      </motion.div>
    </div>
  );
}
