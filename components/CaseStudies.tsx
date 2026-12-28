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
        <div className="max-w-2xl mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-mist-100">
            {tr.heading}
          </h2>
          <p className="mt-4 text-mist-300 leading-relaxed">{tr.desc}</p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {tr.cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group grid md:grid-cols-12 gap-8 md:gap-12 py-12 items-start"
            >
              {/* Left: title & CTA */}
              <div className="md:col-span-4 md:sticky md:top-24">
                <p className="text-xs font-medium text-gold-400 mb-2">{tr.tag}</p>
                <h3 className="font-display font-semibold text-2xl sm:text-[1.7rem] leading-snug text-mist-100 group-hover:text-gold-300 transition-colors duration-200">
                  {c.title}
                </h3>
                <a
                  href={c.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors"
                >
                  {tr.cta} <ArrowUpRight size={15} />
                </a>
              </div>

              {/* Right: narrative steps */}
              <div className="md:col-span-8 grid sm:grid-cols-3 gap-6 sm:gap-8">
                {sections(c).map(({ key, text, Icon }) => (
                  <div key={key} className="border-t border-white/10 pt-4 sm:border-t-0 sm:pt-0">
                    <div className="flex items-center gap-2 mb-2.5">
                      <Icon size={14} className="text-gold-400 shrink-0" />
                      <p className="text-xs font-semibold text-gold-400">{key}</p>
                    </div>
                    <p className="text-sm text-mist-300 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
