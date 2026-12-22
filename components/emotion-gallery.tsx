"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { copy, emotions, Language } from "@/lib/content";
import { EmotionFace, PackageArt, Reveal } from "@/components/ui";

export function EmotionGallery({ lang }: { lang: Language }) {
  const [selected, setSelected] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const c = copy[lang].solution;
  const active = selected === null ? null : emotions[selected];

  useEffect(() => {
    if (selected === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-6">
        {emotions.map((emotion, index) => (
          <Reveal key={emotion.id} delay={index * 0.05}>
            <motion.button
              whileHover={reduce ? undefined : { y: -8, rotate: index % 2 ? 1 : -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(index)}
              className="group relative flex h-full min-h-[250px] w-full flex-col overflow-hidden rounded-[24px] p-4 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-navy md:min-h-[310px] md:p-5"
              style={{ backgroundColor: emotion.soft }}
              aria-label={`${c.openCard}: ${emotion.name[lang]}`}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-navy/45">0{index + 1}</span>
              <EmotionFace id={emotion.id} color={emotion.color} className="mx-auto my-3 w-full max-w-[150px] transition-transform duration-500 group-hover:scale-105 md:my-5" />
              <span className="mt-auto block text-lg font-extrabold tracking-[-0.035em] text-navy md:text-xl">{emotion.name[lang]}</span>
              <span className="mt-1 hidden text-xs leading-5 text-navy/55 md:block">{emotion.tagline[lang]}</span>
              <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/60 text-navy opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={15} /></span>
            </motion.button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && selected !== null && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-navy/80 p-3 backdrop-blur-md md:p-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-labelledby="emotion-title"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-2xl md:grid-cols-[1.05fr_1fr]"
              onClick={(event) => event.stopPropagation()}
            >
              <button autoFocus onClick={() => setSelected(null)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow-md transition hover:bg-yellow" aria-label={c.close}><X size={20} /></button>
              <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden p-8 md:min-h-[540px]" style={{ backgroundColor: active.soft }}>
                <div className="absolute left-6 top-6 text-[10px] font-bold uppercase tracking-[0.18em] text-navy/45">{c.concept}</div>
                <EmotionFace id={active.id} color={active.color} className="relative z-10 -mb-14 w-40 md:w-48" />
                <PackageArt color={active.color} soft={active.soft} name={active.id} />
                <span className="absolute bottom-6 right-6 text-[70px] font-extrabold leading-none tracking-[-0.08em] text-navy/[0.06]">0{selected + 1}</span>
              </div>
              <div className="flex flex-col justify-center p-7 md:p-12">
                <span className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: active.color }}>Emotional theme 0{selected + 1}</span>
                <h3 id="emotion-title" className="mt-3 text-4xl font-extrabold tracking-[-0.055em] text-navy md:text-5xl">{active.name[lang]}</h3>
                <p className="mt-3 text-base font-semibold text-navy/65">{active.tagline[lang]}</p>
                <p className="mt-6 text-sm leading-7 text-navy/60">{active.description[lang]}</p>
                <div className="mt-7 border-t border-navy/10 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-navy/40">{c.gift}</h4>
                  <p className="mt-3 text-sm leading-7 text-navy/70">{active.gift[lang]}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.items.map((item) => <span key={item.en} className="rounded-full px-3 py-2 text-[11px] font-bold text-navy/65" style={{ backgroundColor: active.soft }}>{item[lang]}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
