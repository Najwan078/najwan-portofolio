"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Eye,
  Clock,
  TrendingUp,
  GraduationCap,
  Award,
  FileText,
  ChevronDown,
} from "lucide-react";
import WordReveal from "./WordReveal";
import ParticleBackground3D from "./ParticleBackground3D";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";

const icons = [Code2, Eye, Clock, TrendingUp];

export default function About() {
  const { lang } = useLanguage();
  const tr = t[lang].about;
  const [openCertGroup, setOpenCertGroup] = useState<string | null>(null);
  const certContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        certContainerRef.current &&
        !certContainerRef.current.contains(e.target as Node)
      ) {
        setOpenCertGroup(null);
      }
    }
    if (openCertGroup) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openCertGroup]);

  return (
    <section id="about" className="relative py-24 sm:py-28 px-4 sm:px-6 md:px-10 scroll-mt-16">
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

          <div ref={certContainerRef} className="card-surface rounded-2xl p-6 relative z-20">
            <div className="flex items-center gap-2.5 mb-4">
              <Award size={18} className="text-gold-400 shrink-0" />
              <h3 className="font-display font-semibold text-lg text-mist-100">
                {tr.certificatesTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {tr.certificateGroups.map((group) => {
                const isOpen = openCertGroup === group.id;
                const useTwoCols = group.items.length > 4;
                return (
                  <div key={group.id} className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCertGroup((prev) =>
                          prev === group.id ? null : group.id
                        )
                      }
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-mist-100 hover:border-gold-400/60 hover:text-gold-400 transition-colors cursor-pointer"
                    >
                      <FileText size={15} />
                      <span>{group.label}</span>
                      <span className="text-xs text-mist-400 tabular-nums">
                        ({group.items.length})
                      </span>
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className={`absolute left-0 top-full mt-2 z-50 rounded-2xl border border-white/10 bg-ink-800 shadow-glow max-h-72 overflow-y-auto overscroll-contain ${
                            useTwoCols
                              ? "w-[calc(100vw-3rem)] max-w-[280px] sm:max-w-none sm:w-[460px] sm:left-auto sm:right-0 grid grid-cols-1 sm:grid-cols-2"
                              : "min-w-[260px]"
                          }`}
                        >
                          {group.items.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setOpenCertGroup(null)}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-mist-100 hover:bg-white/5 hover:text-gold-400 transition-colors group/item border-b border-white/5 last:border-b-0"
                            >
                              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 group-hover/item:bg-gold-500/10 transition-colors">
                                <FileText
                                  size={14}
                                  className="text-mist-400 group-hover/item:text-gold-400 transition-colors"
                                />
                              </span>
                              <span className="flex flex-col min-w-0">
                                <span className="font-medium leading-tight">
                                  {item.label}
                                </span>
                                <span className="text-[11px] text-mist-400 leading-tight mt-0.5">
                                  {item.sublabel}
                                </span>
                              </span>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
