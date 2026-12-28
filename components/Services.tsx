"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import ServiceCard from "./ServiceCard";
import WordReveal from "./WordReveal";
import ParticleBackground3D from "./ParticleBackground3D";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";

export default function Services() {
  const { lang } = useLanguage();
  const tr = t[lang].services;

  return (
    <section id="services" className="relative py-28 px-6 md:px-10">
      <ParticleBackground3D variant="services" />
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end pb-12">
          <motion.h2
            className="md:col-span-7 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-mist-100"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <WordReveal key={lang + "-svc"} text={tr.heading} />
          </motion.h2>
          <p className="md:col-span-5 text-mist-300 text-sm sm:text-base leading-relaxed">
            {tr.desc}
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {services.map((service, i) => (
            <ServiceCard key={service.name} service={service} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
