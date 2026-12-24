"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Expand, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";

export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(query.matches);
  }, []);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, intro, dark = false, className = "" }: { eyebrow: string; title: string; intro?: string; dark?: boolean; className?: string }) {
  return (
    <Reveal className={className}>
      <div className={`eyebrow ${dark ? "text-yellow" : "text-[#7A681F]"}`}>{eyebrow}</div>
      <h2 className={`section-title mt-5 ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {intro && <p className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${dark ? "text-white/60" : "text-navy/60"}`}>{intro}</p>}
    </Reveal>
  );
}

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  const formatted = display.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 1,
    maximumFractionDigits: Number.isInteger(value) ? 0 : 1,
  });
  return <span ref={ref}>{formatted}{suffix}</span>;
}

type LightboxImage = { src: string; alt: string } | null;
const LightboxContext = createContext<(image: LightboxImage) => void>(() => undefined);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [image, setImage] = useState<LightboxImage>(null);

  useEffect(() => {
    if (!image) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setImage(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [image]);

  return (
    <LightboxContext.Provider value={setImage}>
      {children}
      <AnimatePresence>
        {image && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-lg md:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setImage(null)} role="dialog" aria-modal="true" aria-label={image.alt}
          >
            <motion.img
              src={asset(image.src)} alt={image.alt}
              className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-2xl"
              initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }} onClick={(event) => event.stopPropagation()}
            />
            <button autoFocus className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-navy transition hover:bg-yellow" onClick={() => setImage(null)} aria-label="Close image">
              <X size={22} />
            </button>
            <p className="absolute bottom-5 left-1/2 w-max max-w-[85vw] -translate-x-1/2 text-center text-sm text-white/70">{image.alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}

export function Photo({ src, alt, caption, className = "", imageClassName = "", eager = false }: { src: string; alt: string; caption?: string; className?: string; imageClassName?: string; eager?: boolean }) {
  const open = useContext(LightboxContext);
  return (
    <figure className={`group flex flex-col ${className}`}>
      <button className="relative block min-h-0 w-full flex-1 overflow-hidden rounded-[inherit] text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow" onClick={() => open({ src, alt })} aria-label={`${alt} — enlarge`}>
        <img
          src={asset(src)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async"
          className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.025] ${imageClassName}`}
        />
        <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white/90 text-navy opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <Expand size={17} />
        </span>
      </button>
      {caption && <figcaption className="mt-3 text-xs font-medium uppercase tracking-[0.13em] text-navy/45">{caption}</figcaption>}
    </figure>
  );
}

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="Emogy home">
      <span className="relative h-11 w-11 overflow-hidden rounded-[15px] bg-white shadow-sm transition-transform duration-300 group-hover:-rotate-6">
        <img src={asset("/images/emogy-logo.webp")} alt="" className="h-full w-full object-cover" />
      </span>
      <span className="leading-none">
        <span className={`block text-[22px] font-extrabold tracking-[-0.05em] ${inverse ? "text-white" : "text-navy"}`}>Emogy</span>
        <span className={`mt-1 block text-[8px] font-bold uppercase tracking-[0.28em] ${inverse ? "text-white/45" : "text-navy/45"}`}>Moodex</span>
      </span>
    </a>
  );
}

export function TextLink({ children, href }: { children: React.ReactNode; href: string }) {
  return <a href={href} className="group inline-flex items-center gap-2 text-sm font-bold text-navy">{children}<ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>;
}

export function EmotionFace({ id, color, className = "" }: { id: string; color: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 160 160" className={className} role="img" aria-label={`${id} emotion character`}>
      <defs>
        <radialGradient id={`face-${uid}`} cx="35%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.82" />
        </radialGradient>
        <filter id={`shadow-${uid}`} x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#0B1633" floodOpacity="0.12" /></filter>
      </defs>
      {id === "happiness" && <g fill={color}><path d="M78 8h5l2 19H76z" /><path d="m29 24 4-4 14 13-5 5z" /><path d="m128 20 4 4-13 14-5-5z" /></g>}
      {id === "anger" && <g fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"><path d="m29 28-8-11m8 11-14 1m116-1 8-11m-8 11 14 1" /></g>}
      {id === "anxiety" && <path d="M116 23c22-18 30 7 14 12-18 6-25-15-7-21 13-4 18 9 8 13" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />}
      {id === "calm" && <path d="M108 32c8-21 23-20 25-19-1 14-9 24-25 19Z" fill={color} opacity="0.8" />}
      {id === "neutral" && <ellipse cx="80" cy="25" rx="25" ry="7" fill="none" stroke={color} strokeWidth="4" opacity="0.7" />}
      {id === "sadness" && <path d="M29 44c-2-14 12-22 22-14 9-14 29-7 28 7" fill={color} opacity="0.25" />}
      <circle cx="80" cy="84" r="54" fill={`url(#face-${uid})`} filter={`url(#shadow-${uid})`} />
      <ellipse cx="59" cy="62" rx="18" ry="10" fill="#fff" opacity="0.17" transform="rotate(-25 59 62)" />
      <g stroke="#171535" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {id === "happiness" && <><path d="M51 76c4-7 10-7 14 0m30 0c4-7 10-7 14 0" /><path d="M58 94c8 22 36 22 44 0" fill="#171535" /><path d="M72 108c5-4 12-4 17 0" stroke="#F7A2A2" strokeWidth="4" /></>}
        {id === "sadness" && <><path d="m49 67 15 6m47-6-15 6" /><circle cx="58" cy="81" r="2.5" fill="#171535" /><circle cx="102" cy="81" r="2.5" fill="#171535" /><path d="M65 110c8-11 22-11 30 0" /></>}
        {id === "anger" && <><path d="m47 66 20 10m46-10-20 10" /><path d="M54 83h12m28 0h12" /><path d="M62 109c10-13 26-13 36 0" /></>}
        {id === "anxiety" && <><path d="m48 66 16-5m48 5-16-5" /><circle cx="58" cy="80" r="3" fill="#171535" /><circle cx="102" cy="80" r="3" fill="#171535" /><path d="M59 105c7-10 12 9 20 0s13 9 22 0" /></>}
        {id === "calm" && <><path d="M49 79c5 6 12 6 17 0m28 0c5 6 12 6 17 0" /><path d="M65 98c8 11 22 11 30 0" /></>}
        {id === "neutral" && <><path d="M58 73v10m44-10v10" /><path d="M66 103h28" /></>}
      </g>
      {id === "sadness" && <path d="M105 86c11 14 10 22 3 23-8 1-11-9-3-23Z" fill="#D8EEFF" opacity="0.95" />}
      {id === "anxiety" && <path d="M116 70c9 12 7 19 1 19-7 0-9-8-1-19Z" fill="#E6DEFF" opacity="0.9" />}
    </svg>
  );
}

export function PackageArt({ color, soft, name }: { color: string; soft: string; name: string }) {
  return (
    <svg viewBox="0 0 300 230" className="h-auto w-full" role="img" aria-label={`${name} blind box packaging concept`}>
      <defs><linearGradient id={`box-${name}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={soft} /><stop offset="1" stopColor={color} stopOpacity="0.8" /></linearGradient></defs>
      <ellipse cx="150" cy="207" rx="93" ry="13" fill="#0B1633" opacity="0.09" />
      <path d="m64 77 91-38 83 39-90 42Z" fill={soft} />
      <path d="m64 77 84 43v88l-84-41Z" fill={`url(#box-${name})`} />
      <path d="m148 120 90-42v88l-90 42Z" fill={color} opacity="0.8" />
      <path d="m64 77 37-48 54-24 45 34-45 39Z" fill={soft} opacity="0.9" />
      <path d="m155 78 45-39 38 39-46 28Z" fill={color} opacity="0.65" />
      <rect x="165" y="123" width="52" height="52" rx="16" fill="#FFFFFF" opacity="0.8" transform="rotate(-2 165 123)" />
      <text x="191" y="160" textAnchor="middle" fontSize="35" fontWeight="800" fill="#0B1633" opacity="0.65">?</text>
      <text x="82" y="136" fontSize="11" fontWeight="800" letterSpacing="2" fill="#0B1633" opacity="0.7" transform="rotate(27 82 136)">MOODEX</text>
      <path d="m94 153 6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z" fill="#fff" opacity="0.65" transform="scale(.45) translate(115 200)" />
    </svg>
  );
}
