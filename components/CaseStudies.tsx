"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, AlertCircle, Lightbulb, TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";
import ParticleBackground3D from "./ParticleBackground3D";

const labelIcons = [AlertCircle, Lightbulb, TrendingUp] as const;

export default function CaseStudies() {
  const { lang } = useLanguage();
  const tr = t[lang].caseStudies;

  const sections = (c: (typeof tr.cases)[0]) => [
    { key: tr.labels.problem, text: c.problem, Icon: labelIcons[0] },
    { key: tr.labels.solution, text: c.solution, Icon: labelIcons[1] },
    { key: tr.labels.outcome, text: c.outcome, Icon: labelIcons[2] },
  ];

  return (
    <section className="relative py-24 px-6 md:px-10 overflow-hidden">
      <ParticleBackground3D variant="casestudies" />
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-mist-100 max-w-2xl">
          {tr.heading}
        </h2>
        <p className="mt-4 max-w-xl text-mist-400">{tr.desc}</p>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {tr.cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="group relative card-solid rounded-2xl p-6 sm:p-7 overflow-hidden transition-all duration-300 hover:border-gold-400/40"
            >
              {/* top gold accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <span className="eyebrow text-gold-400/70">{tr.tag}</span>
              <h3 className="font-display font-semibold text-xl text-mist-100 mt-2 mb-6 group-hover:text-gold-300 transition-colors duration-200">
                {c.title}
              </h3>

              <div className="space-y-5">
                {sections(c).map(({ key, text, Icon }) => (
                  <div key={key} className="flex gap-3">
                    <div className="shrink-0 mt-0.5 flex items-center justify-center w-7 h-7 rounded-lg bg-gold-400/10 border border-gold-400/15">
                      <Icon size={13} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="eyebrow text-gold-400 mb-1">{key}</p>
                      <p className="text-sm text-mist-400 leading-relaxed">{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={c.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors pt-5 border-t border-white/10 w-full"
              >
                {tr.cta} <ArrowUpRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
