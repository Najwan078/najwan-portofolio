"use client";

import { motion } from "framer-motion";
import { Code2, Eye, Clock, TrendingUp, GraduationCap, Award } from "lucide-react";
import WordReveal from "./WordReveal";
import ParticleBackground3D from "./ParticleBackground3D";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";

const icons = [Code2, Eye, Clock, TrendingUp];

export default function About() {
  const { lang } = useLanguage();
  const tr = t[lang].about;

  return (
    <section id="about" className="relative py-24 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden scroll-mt-16">
      <ParticleBackground3D variant="about" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-mist-100 leading-tight mb-6">
              <WordReveal key={lang + "-h1"} text={tr.heading1} />
            </h2>

            <div className="flex flex-wrap gap-x-8 gap-y-4 border-y border-white/10 py-5 mb-8">
              {tr.facts.map((f) => (
                <div key={f.label}>
                  <p className="text-xs text-mist-400">{f.label}</p>
                  <p className="text-sm font-semibold text-gold-400 mt-0.5">{f.value}</p>
                </div>
              ))}
            </div>

            {tr.bio.map((paragraph, pi) => (
              <p
                key={pi}
                className={`${pi > 0 ? "mt-4 " : ""}text-mist-300 leading-relaxed max-w-prose`}
              >
                {paragraph.map((seg, si) =>
                  seg.h ? (
                    <span key={si} className="text-mist-100 font-medium">{seg.text}</span>
                  ) : (
                    <span key={si}>{seg.text}</span>
                  )
                )}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-mist-100 leading-tight mb-6">
              <WordReveal key={lang + "-h2"} text={tr.heading2} />
            </h2>
            <p className="text-mist-300 leading-relaxed mb-8 max-w-prose">{tr.sub2}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              {tr.principles.map((pr, i) => {
                const Icon = icons[i];
                return (
                  <motion.div
                    key={pr.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: 0.06 + i * 0.06 }}
                    className="card-surface rounded-2xl p-5 transition-colors duration-200 hover:border-gold-400/35"
                  >
                    <Icon size={18} className="text-gold-400 mb-3" />
                    <p className="text-sm font-semibold text-mist-100 mb-1.5">{pr.label}</p>
                    <p className="text-sm text-mist-300/85 leading-relaxed">{pr.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Compact Education & Certificates summary */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
        >
          <div className="card-surface rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <GraduationCap size={18} className="text-gold-400 shrink-0" />
              <h3 className="font-display font-semibold text-lg text-mist-100">
                {tr.educationTitle}
              </h3>
            </div>
            <ul className="space-y-4">
              {tr.education.map((edu) => (
                <li
                  key={edu.school}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-t border-white/10 first:border-t-0 pt-3 first:pt-0"
                >
                  <div>
                    <p className="text-sm font-semibold text-mist-100">{edu.school}</p>
                    <p className="text-xs text-mist-300 mt-0.5">{edu.program}</p>
                  </div>
                  <span className="text-xs text-mist-400 shrink-0">{edu.period}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Award size={18} className="text-gold-400 shrink-0" />
              <h3 className="font-display font-semibold text-lg text-mist-100">
                {tr.certificatesTitle}
              </h3>
            </div>
            <ul className="space-y-4">
              {tr.certificates.map((cert) => (
                <li
                  key={cert.title}
                  className="border-t border-white/10 first:border-t-0 pt-3 first:pt-0"
                >
                  <p className="text-sm font-semibold text-mist-100">{cert.title}</p>
                  <p className="text-xs text-mist-300 mt-0.5">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
