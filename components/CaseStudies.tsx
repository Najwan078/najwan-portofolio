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
    <section className="relative py-28 px-6 md:px-10 overflow-hidden">
      <ParticleBackground3D variant="casestudies" />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-mist-100">
            {tr.heading}
          </h2>
          <p className="mt-4 text-mist-300 leading-relaxed">{tr.desc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tr.cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
              className="group card-solid rounded-2xl p-6 sm:p-7 flex flex-col transition-colors duration-200 hover:border-gold-400/40"
            >
              <p className="text-xs font-medium text-gold-400 mb-2">{tr.tag}</p>
              <h3 className="font-display font-semibold text-xl sm:text-2xl leading-snug text-mist-100 mb-6 group-hover:text-gold-300 transition-colors duration-200">
                {c.title}
              </h3>

              <div className="space-y-5 flex-1">
                {sections(c).map(({ key, text, Icon }) => (
                  <div key={key} className="flex gap-3">
                    <div className="shrink-0 mt-0.5 flex items-center justify-center w-7 h-7 rounded-lg bg-gold-400/10 border border-gold-400/20">
                      <Icon size={14} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gold-400 mb-1">{key}</p>
                      <p className="text-sm text-mist-300 leading-relaxed">{text}</p>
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
                {tr.cta} <ArrowUpRight size={15} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
