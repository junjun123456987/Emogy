"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { copy, Language, surveyData } from "@/lib/content";

export function ResearchChart({ lang }: { lang: Language }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const data = surveyData[active];
  const c = copy[lang].research;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="mt-12 overflow-hidden rounded-[28px] bg-white text-navy shadow-soft md:mt-16">
      <div className="grid grid-cols-2 border-b border-navy/10 lg:grid-cols-4">
        {surveyData.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActive(index)}
            className={`relative min-h-28 border-b border-r border-navy/10 p-4 text-left transition last:border-r-0 md:min-h-32 md:p-6 lg:border-b-0 ${active === index ? "bg-cream" : "bg-white hover:bg-cream/50"}`}
            aria-pressed={active === index}
          >
            <span className="block text-2xl font-extrabold tracking-[-0.05em] md:text-3xl" style={{ color: item.color }}>{item.value}%</span>
            <span className="mt-2 block text-[11px] font-semibold leading-5 text-navy/55 md:text-xs">{item.short[lang]}</span>
            {active === index && <motion.span layoutId="research-tab" className="absolute inset-x-0 bottom-0 h-1" style={{ backgroundColor: item.color }} />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={data.id}
          initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
          className="grid gap-10 p-6 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-12"
        >
          <div className="flex flex-col items-center border-b border-navy/10 pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
            <div className="relative h-56 w-56 md:h-64 md:w-64">
              <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90" role="img" aria-label={`${data.value}% ${data.label[lang]}`}>
                <circle cx="90" cy="90" r={radius} fill="none" stroke="#EFF0F2" strokeWidth="15" />
                <motion.circle
                  cx="90" cy="90" r={radius} fill="none" stroke={data.color} strokeWidth="15" strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={reduce ? false : { strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: circumference * (1 - data.value / 100) }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-extrabold tracking-[-0.07em] md:text-6xl">{data.value}<span className="text-2xl">%</span></span>
                <span className="mt-2 text-xs font-medium text-navy/45">{c.respondents}</span>
              </div>
            </div>
            <div className="mt-5 rounded-full bg-cream px-4 py-2 text-xs font-bold text-navy/65">{data.count} / 586 · {data.multi ? c.multi : c.single}</div>
          </div>

          <div>
            <div className="eyebrow !text-navy/40">{c.explore} · 0{active + 1}</div>
            <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.035em] md:text-3xl">{data.label[lang]}</h3>
            <p className="mt-3 text-sm leading-6 text-navy/55">{data.question[lang]}</p>
            <div className="mt-7 space-y-5">
              {data.categories.map((category, index) => {
                const percent = category.count / 586 * 100;
                return (
                  <div key={category.label.en}>
                    <div className="mb-2 flex items-end justify-between gap-4 text-xs md:text-sm">
                      <span className="font-semibold text-navy/70">{category.label[lang]}</span>
                      <span className="whitespace-nowrap font-bold"><span className="mr-2 font-medium text-navy/35">{category.count}</span>{percent.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-navy/[0.07]">
                      <motion.div
                        className="h-full rounded-full" style={{ backgroundColor: data.color }}
                        initial={reduce ? false : { width: 0 }} animate={{ width: `${percent}%` }}
                        transition={{ duration: 0.7, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-7 border-l-2 pl-4 text-xs leading-6 text-navy/55" style={{ borderColor: data.color }}>{data.insight[lang]}</p>
            <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-xs font-semibold leading-6 text-navy/70">{data.design[lang]}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
