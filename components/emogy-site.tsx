"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUp, AudioLines, BrainCircuit, BriefcaseBusiness, Building2,
  Camera, Check, ChevronRight, CircuitBoard, ClipboardList, CloudRain, Coins, Cpu, Cuboid,
  Eye, FileCheck2, GraduationCap, Hand, Handshake, Heart, House, Laptop, Menu,
  MessageCircle, PackageOpen, Radio, ScanFace, ShieldCheck, ShoppingBag,
  Sparkles, Store, UserCheck, Users, X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { EmotionGallery } from "@/components/emotion-gallery";
import { ModelViewer } from "@/components/model-viewer";
import { MotionGif } from "@/components/motion-gif";
import { ResearchChart } from "@/components/research-chart";
import { asset, Brand, CountUp, EmotionFace, LightboxProvider, PackageArt, Photo, Reveal, SectionHeading } from "@/components/ui";
import { copy, dolls, emotions, labProjects, Language, photos, products, releaseLabels, ReleaseStatus, scenarios, studentNeeds, teamMembers, techModules, timeline } from "@/lib/content";

const sectionClass = "px-5 py-16 sm:px-8 md:py-24 lg:px-12";
const containerClass = "mx-auto max-w-site";

const statusTone: Record<ReleaseStatus, string> = {
  completed: "bg-mint text-navy/75",
  development: "bg-yellow text-navy",
  planned: "bg-navy/[0.07] text-navy/55",
  prototype: "bg-mist text-navy/75",
  concept: "bg-lilac text-navy/75",
};

export function EmogySite() {
  const [lang, setLang] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [machineView, setMachineView] = useState<"front" | "open">("front");
  const [activeModel, setActiveModel] = useState<"character" | "machine">("character");
  const c = copy[lang];
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const statusText = (status: ReleaseStatus) => releaseLabels[status][lang];
  const collectionLabel = c.nav.find((item) => item.id === "collection")?.label ?? "Products";

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const techIcons = [ScanFace, AudioLines, BrainCircuit, Cpu, CircuitBoard, PackageOpen];
  const flowIcons = [UserCheck, Camera, BrainCircuit, Sparkles, Cpu, PackageOpen];
  const revenueIcons = [ShoppingBag, Store, Handshake];
  const sceneIcons = [GraduationCap, Building2, BriefcaseBusiness, House];
  const labIcons = [Hand, Laptop, Radio, Cuboid];
  const stepIcons = [ScanFace, BrainCircuit, Sparkles, PackageOpen];
  const wellbeingIcons = [Eye, MessageCircle, Sparkles, Heart];
  const careFlowIcons = [CloudRain, ScanFace, UserCheck, Sparkles, Hand, Heart];
  const audienceIcons = [Users, ShoppingBag, Handshake];
  const costIcons = [Cpu, Cuboid, PackageOpen, Laptop];
  const campusIcons = [GraduationCap, Coins, ScanFace, Check, PackageOpen];
  const validationIcons = [ClipboardList, CircuitBoard, Cpu, FileCheck2];
  const machinePhoto = machineView === "front" ? photos.front : photos.open;

  return (
    <LightboxProvider>
      <motion.div initial={false} className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-yellow" style={{ scaleX: progress }} />
      <header className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${scrolled || menuOpen ? "border-b border-navy/10 bg-cream/95 shadow-sm backdrop-blur-xl" : "bg-transparent"}`}>
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Brand />
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
            {c.nav.map((item) => <a key={item.id} href={`#${item.id}`} className="nav-link">{item.label}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => setLang(lang === "en" ? "zh" : "en")} className="grid h-10 min-w-14 place-items-center rounded-full border border-navy/15 px-3 text-xs font-bold text-navy transition hover:border-navy hover:bg-navy hover:text-white" aria-label="Switch language">
              {c.common.language}
            </button>
            <a href="#collection" className="hidden h-10 items-center gap-2 rounded-full bg-navy px-4 text-xs font-bold text-white transition hover:bg-ink sm:flex"><PackageOpen size={14} />{collectionLabel}</a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy xl:hidden" aria-expanded={menuOpen} aria-label={menuOpen ? c.common.close : c.common.menu}>
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-navy/10 bg-cream px-5 py-5 xl:hidden" aria-label="Mobile navigation">
            <div className="mx-auto grid max-w-site grid-cols-2 gap-2">
              {c.nav.map((item, index) => (
                <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="flex items-center justify-between rounded-2xl bg-white p-4 text-sm font-bold text-navy">
                  <span><span className="mr-2 text-[10px] text-navy/30">{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>{item.label}</span><ChevronRight size={15} />
                </a>
              ))}
              <a href="#collection" onClick={() => setMenuOpen(false)} className="col-span-2 flex items-center justify-center gap-2 rounded-2xl bg-yellow p-4 text-sm font-bold text-navy"><PackageOpen size={16} />{c.hero.secondary}</a>
            </div>
          </motion.nav>
        )}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-cream px-5 pb-16 pt-32 sm:px-8 md:pt-40 lg:px-12 lg:pb-20">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-yellow/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 top-[45%] h-96 w-96 rounded-full bg-lilac/50 blur-3xl" />
          <div className={`${containerClass} relative`}>
            <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16">
              <div className="relative z-10">
                <Reveal>
                  <div className="mb-7 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-3 rounded-full border border-navy/10 bg-white/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy/60 backdrop-blur">
                      <span className="h-2 w-2 rounded-full bg-[#65BFA0] ring-4 ring-[#65BFA0]/15" />{c.hero.kicker}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-yellow px-4 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-navy">
                      <Heart size={13} />{c.hero.track}
                    </span>
                  </div>
                  <h1 className="max-w-3xl text-[clamp(3.5rem,7.4vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.075em] text-navy">
                    {c.hero.line1}<br /><span className="relative inline-block"><span className="relative z-10">{c.hero.accent}</span><span className="absolute -bottom-1 left-0 -z-0 h-4 w-full -rotate-2 rounded-full bg-yellow md:h-6" /></span>
                  </h1>
                  <p className="mt-8 text-xl font-semibold tracking-[-0.025em] text-navy/80 md:text-2xl">{c.hero.tagline}</p>
                  <p className="mt-5 max-w-xl text-base leading-8 text-navy/55 md:text-lg">{c.hero.description}</p>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <a href="#solution" className="button-primary">{c.hero.primary}<ArrowRight size={18} /></a>
                    <a href="#collection" className="button-secondary"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy text-white"><PackageOpen size={13} /></span>{c.hero.secondary}</a>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.12} className="relative mx-auto w-full max-w-[560px] lg:mx-0">
                <div className="absolute -left-8 top-20 h-28 w-28 rounded-full bg-lilac" />
                <div className="absolute -right-5 bottom-28 h-24 w-24 rounded-full border-[18px] border-mint" />
                <div className="relative rounded-[38px] bg-yellow p-3 shadow-soft md:p-4">
                  <div className="relative overflow-hidden rounded-[28px]">
                    <MotionGif
                      src="/media/emogy-intro.gif"
                      poster="/media/emogy-intro-poster.webp"
                      alt={c.media.introAlt}
                      badge={c.media.introBadge}
                      playLabel={c.media.play}
                      pauseLabel={c.media.pause}
                      className="aspect-video rounded-[28px] bg-[#0B1224]"
                    />
                  </div>
                  <div className="mt-3 rounded-[24px] bg-white p-3 md:p-4">
                    <p className="mb-2 px-1 text-[9px] font-bold uppercase tracking-[0.13em] text-navy/40">{c.hero.themes}</p>
                    <div className="grid grid-cols-6 gap-1 md:gap-2">
                      {emotions.map((emotion) => (
                        <a key={emotion.id} href="#emotions" className="group rounded-2xl px-1 py-1 text-center transition hover:bg-cream" aria-label={emotion.name[lang]}>
                          <EmotionFace id={emotion.id} color={emotion.color} className="mx-auto w-full max-w-16 transition-transform group-hover:-translate-y-1" />
                          <span className="mt-0.5 hidden text-[8px] font-bold text-navy/45 sm:block">{emotion.name[lang]}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-12 border-y border-navy/10 md:mt-14">
              <div className="grid grid-cols-2 lg:grid-cols-4">
                {c.stats.map((stat, index) => (
                  <div key={stat.label} className={`min-h-36 py-7 md:min-h-40 md:py-8 ${index % 2 ? "border-l border-navy/10 pl-5 md:pl-8" : "pr-4"} ${index > 1 ? "border-t border-navy/10 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l lg:pl-8" : ""} ${index === 3 ? "lg:pl-8" : ""}`}>
                    <div className="text-4xl font-extrabold tracking-[-0.06em] text-navy md:text-5xl"><CountUp value={stat.value} suffix={stat.suffix} /></div>
                    <p className="mt-3 max-w-[220px] text-[11px] font-semibold leading-5 text-navy/45 md:text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <a href="#story" className="mt-8 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-navy/35 md:inline-flex"><ArrowDown size={15} className="animate-bounce" />{c.hero.scroll}</a>
          </div>
        </section>

        <section id="story" className={`${sectionClass} bg-white`}>
          <div className={containerClass}>
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
              <SectionHeading eyebrow={c.story.eyebrow} title={c.story.title} />
              <Reveal delay={0.1} className="flex flex-col justify-end">
                <p className="text-lg font-medium leading-8 text-navy/75">{c.story.intro}</p>
                <p className="mt-5 text-sm leading-7 text-navy/50 md:text-base">{c.story.body}</p>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {[
                { title: c.story.weNoticed, text: c.story.weNoticedText },
                { title: c.story.weWanted, text: c.story.weWantedText },
                { title: c.story.weDesigned, text: c.story.weDesignedText },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06} className="h-full">
                  <div className={`h-full rounded-[26px] p-7 md:p-8 ${index === 0 ? "bg-cream" : index === 1 ? "bg-lilac" : "bg-yellow"}`}>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-navy/45">0{index + 1}</span>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.045em] text-navy">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-navy/60">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-12 md:grid-rows-2">
              <Reveal className="md:col-span-7 md:row-span-2">
                <Photo src={photos.teamPrototype.src} alt={photos.teamPrototype.alt[lang]} caption={c.story.testCaption} className="h-[360px] rounded-[28px] md:h-[620px]" />
              </Reveal>
              <Reveal delay={0.08} className="relative md:col-span-5">
                <Photo src={photos.earlySketch.src} alt={photos.earlySketch.alt[lang]} caption={c.story.sketchCaption} className="h-[300px] rounded-[28px]" />
                <Photo src={photos.sketching.src} alt={photos.sketching.alt[lang]} className="absolute bottom-10 right-4 h-24 w-32 rounded-2xl border-4 border-white bg-white shadow-xl md:h-28 md:w-40" />
              </Reveal>
              <Reveal delay={0.14} className="md:col-span-5">
                <Photo src={photos.teamWorking.src} alt={photos.teamWorking.alt[lang]} caption={c.story.teamCaption} className="h-[290px] rounded-[28px]" />
              </Reveal>
            </div>

            <Reveal className="mt-14">
              <div className="flex flex-col justify-between gap-2 border-b border-navy/10 pb-5 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.story.needsTitle}</h3>
                <p className="text-xs font-semibold text-navy/40">{c.story.needsSub}</p>
              </div>
              <div className="grid divide-y divide-navy/10 md:grid-cols-2 md:divide-y-0">
                {studentNeeds.map((need, index) => (
                  <div key={need.title.en} className="flex gap-4 py-4 md:border-b md:border-navy/10 md:pr-8 md:last:border-b-0">
                    <span className="mt-0.5 text-[10px] font-bold text-navy/25">0{index + 1}</span>
                    <div>
                      <h4 className="text-sm font-extrabold text-navy">{need.title[lang]}</h4>
                      <p className="mt-1.5 text-xs leading-6 text-navy/50">{need.text[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mx-auto mt-16 max-w-4xl text-center">
              <span className="font-serif text-6xl leading-none text-yellow">“</span>
              <blockquote className="-mt-5 text-2xl font-semibold leading-snug tracking-[-0.04em] text-navy md:text-4xl">{c.story.quote}</blockquote>
              <span className="mt-5 block text-[10px] font-bold uppercase tracking-[0.2em] text-navy/35">TEAM EMOGY</span>
            </Reveal>
          </div>
        </section>

        <section id="wellbeing" className={`${sectionClass} bg-cream`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.wellbeing.eyebrow} title={c.wellbeing.title} className="max-w-4xl" />

            <div className="mt-10 divide-y divide-navy/10 rounded-[22px] border border-navy/10 bg-white md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
              {c.wellbeing.trackPoints.map((point) => (
                <div key={point.title} className="flex gap-3 p-5 md:p-6">
                  <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-navy/45" />
                  <div>
                    <h3 className="text-sm font-extrabold tracking-[-0.02em] text-navy">{point.title}</h3>
                    <p className="mt-1.5 text-[11px] leading-5 text-navy/50">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mb-5 mt-14 text-xs font-bold uppercase tracking-[0.16em] text-navy/40">{c.wellbeing.cardsTitle}</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.wellbeing.cards.map((card, index) => {
                const Icon = wellbeingIcons[index];
                const tone = ["bg-mist", "bg-lilac", "bg-white", "bg-mint"][index];
                return (
                  <Reveal key={card.title} delay={index * 0.06} className="h-full">
                    <div className={`flex h-full flex-col rounded-[26px] p-5 md:p-6 ${tone}`}>
                      <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/80 text-navy"><Icon size={18} strokeWidth={1.7} /></span><span className="text-[10px] font-bold text-navy/25">0{index + 1}</span></div>
                      <h4 className="mt-5 text-base font-extrabold leading-6 tracking-[-0.03em] text-navy">{card.title}</h4>
                      <p className="mt-2.5 text-[13px] leading-6 text-navy/55">{card.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-14">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.wellbeing.flowTitle}</h3>
                <p className="text-xs font-semibold text-navy/40">{c.wellbeing.flowSub}</p>
              </div>
              <div className="mt-8 rounded-[28px] bg-navy p-6 md:p-9">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
                  {c.wellbeing.flow.map((step, index) => {
                    const Icon = careFlowIcons[index];
                    return (
                      <div key={step.title} className="relative">
                        <div className="flex items-center gap-3">
                          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${index === 3 ? "bg-yellow text-navy" : "bg-white/10 text-yellow"}`}><Icon size={19} strokeWidth={1.8} /></span>
                          <span className="text-[9px] font-bold tracking-[0.16em] text-white/30">STEP 0{index + 1}</span>
                        </div>
                        <h4 className="mt-4 text-sm font-bold leading-5 text-white">{step.title}</h4>
                        <p className="mt-2 text-[11px] leading-5 text-white/45">{step.text}</p>
                        {index === 2 && <span className="mt-3 inline-block rounded-full bg-yellow px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-navy">{c.wellbeing.plannedNote}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-14">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.wellbeing.careTitle}</h3>
                <p className="text-xs font-semibold text-navy/40">{c.wellbeing.careSub}</p>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                {emotions.map((emotion, index) => (
                  <Reveal key={emotion.id} delay={index * 0.04} className="h-full">
                    <div className="flex h-full flex-col rounded-[22px] p-4" style={{ backgroundColor: emotion.soft }}>
                      <EmotionFace id={emotion.id} color={emotion.color} className="w-11" />
                      <p className="mt-3 text-sm font-extrabold text-navy">{c.wellbeing.care[index].title}</p>
                      <p className="mt-2 text-[11px] leading-5 text-navy/60">{c.wellbeing.care[index].text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <p className="mt-5 max-w-4xl text-[11px] leading-6 text-navy/45">{c.wellbeing.careNote}</p>
            </Reveal>
          </div>
        </section>

        <section id="research" className={`${sectionClass} bg-navy`}>
          <div className={containerClass}>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading eyebrow={c.research.eyebrow} title={c.research.title} intro={c.research.intro} dark className="max-w-3xl" />
              <Reveal delay={0.1} className="flex shrink-0 flex-col gap-3 lg:max-w-[280px]">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex items-center gap-3 text-sm font-bold text-white"><Users size={19} className="text-yellow" />{c.research.sample}</div>
                  <p className="mt-3 text-[11px] leading-5 text-white/40">{c.research.sampleNote}</p>
                </div>
                <div className="rounded-2xl border border-white/10 p-5">
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-yellow">{c.research.scope}</span>
                  <p className="mt-2 text-[11px] leading-5 text-white/40">{c.research.scopeNote}</p>
                </div>
              </Reveal>
            </div>
            <Reveal><ResearchChart lang={lang} /></Reveal>
            <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
              <Reveal className="rounded-[24px] bg-yellow p-7 text-navy md:p-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-navy/45">{c.research.conclusion}</span>
                <p className="mt-4 text-xl font-semibold leading-8 tracking-[-0.02em]">{c.research.conclusionText}</p>
              </Reveal>
              <Reveal delay={0.08} className="flex items-center rounded-[24px] border border-white/10 p-7 md:p-8">
                <p className="text-xs leading-6 text-white/40">{c.research.note}</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="solution" className={`${sectionClass} bg-white`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.solution.eyebrow} title={c.solution.title} intro={c.solution.intro} className="max-w-3xl" />
            <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
              <Reveal>
                <div className="relative">
                  <Photo key={machineView} src={machinePhoto.src} alt={machinePhoto.alt[lang]} className="h-[520px] rounded-[30px] bg-cream md:h-[650px]" imageClassName="object-center" />
                  <span className="pointer-events-none absolute left-5 top-5 rounded-full bg-yellow px-3 py-2 text-[9px] font-bold tracking-[0.15em] text-navy">{c.solution.real}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {(["front", "open"] as const).map((view) => {
                    const photo = view === "front" ? photos.front : photos.open;
                    return (
                      <button key={view} onClick={() => setMachineView(view)} className={`flex items-center gap-3 rounded-2xl border p-2 text-left transition ${machineView === view ? "border-navy bg-cream" : "border-navy/10 bg-transparent hover:bg-cream/60"}`}>
                        <img src={asset(photo.src)} alt="" className="h-14 w-14 rounded-xl object-cover" />
                        <span className="text-xs font-bold text-navy">{view === "front" ? c.solution.front : c.solution.open}</span>
                        {machineView === view && <Check size={15} className="ml-auto mr-2 text-navy" />}
                      </button>
                    );
                  })}
                </div>
              </Reveal>
              <div className="flex flex-col justify-center">
                {c.solution.steps.map((step, index) => {
                  const Icon = stepIcons[index];
                  return (
                    <Reveal key={step.n} delay={index * 0.06}>
                      <div className="group relative flex gap-5 border-b border-navy/10 py-7 first:pt-0 md:gap-7 md:py-8">
                        <div className="relative">
                          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream text-navy shadow-sm transition group-hover:bg-yellow md:h-14 md:w-14"><Icon size={22} strokeWidth={1.7} /></span>
                          {index < 3 && <span className="absolute left-1/2 top-full h-5 w-px bg-navy/15" />}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold tracking-[0.15em] text-navy/30">STEP {step.n}</span>
                          <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-navy md:text-2xl">{step.title}</h3>
                          <p className="mt-3 max-w-md text-sm leading-6 text-navy/50">{step.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <div id="emotions" className="mt-28 scroll-mt-28 md:mt-36">
              <SectionHeading eyebrow={c.solution.emotionsEyebrow} title={c.solution.emotionsTitle} intro={c.solution.emotionsIntro} />
              <EmotionGallery lang={lang} />
            </div>
          </div>
        </section>

        <section id="technology" className={`${sectionClass} bg-cream`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.technology.eyebrow} title={c.technology.title} intro={c.technology.intro} className="max-w-4xl" />
            <Reveal className="mt-14 overflow-x-auto rounded-[26px] bg-navy p-6 md:p-8">
              <div className="grid min-w-[880px] grid-cols-6 items-start">
                {c.technology.flow.map((step, index) => {
                  const Icon = flowIcons[index];
                  return (
                    <div key={step} className="relative flex flex-col items-center text-center">
                      {index < 5 && <div className="absolute left-[65%] top-7 h-px w-[70%] bg-gradient-to-r from-yellow/70 to-white/15"><ChevronRight size={14} className="absolute -right-1 -top-[7px] text-white/35" /></div>}
                      <span className={`grid h-14 w-14 place-items-center rounded-2xl ${index === 3 ? "bg-yellow text-navy" : "bg-white/10 text-yellow"}`}><Icon size={23} strokeWidth={1.7} /></span>
                      <h3 className="mt-4 text-sm font-bold text-white">{step}</h3>
                      <p className="mt-1 text-[10px] text-white/40">{c.technology.flowSub[index]}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal className="mt-5 overflow-hidden rounded-[26px] border border-navy/10 bg-white">
              <div className="grid items-center gap-4 p-4 md:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
                <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-[20px]">
                  <MotionGif
                    src="/media/moodex-engineering.gif"
                    poster="/media/moodex-engineering-poster.webp"
                    alt={c.media.engineeringAlt}
                    badge={c.media.engineeringBadge}
                    playLabel={c.media.play}
                    pauseLabel={c.media.pause}
                    className="aspect-video rounded-[20px]"
                  />
                </div>
                <div className="p-2 md:p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-navy/40">MOODEX · ENGINEERING</span>
                  <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-navy">{c.media.engineeringTitle}</h3>
                  <p className="mt-3 text-sm leading-7 text-navy/55">{c.media.engineeringText}</p>
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-5 flex flex-col gap-4 rounded-[24px] border border-navy/10 bg-white p-6 md:flex-row md:items-center md:p-8">
              <ScanFace size={26} strokeWidth={1.6} className="shrink-0 text-navy" />
              <div>
                <h3 className="text-lg font-extrabold tracking-[-0.03em] text-navy">{c.technology.recognitionTitle}</h3>
                <p className="mt-2 max-w-4xl text-sm leading-7 text-navy/55">{c.technology.recognitionText}</p>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <Reveal className="rounded-[26px] bg-white p-6 md:p-8">
                <div className="flex items-center justify-between"><h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy">{c.technology.implemented}</h3><span className={`rounded-full px-3 py-1 text-[8px] font-bold uppercase tracking-[0.12em] ${statusTone.completed}`}>{statusText("completed")}</span></div>
                <ul className="mt-6 space-y-3">
                  {c.technology.implementedItems.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-navy/60"><Check size={15} strokeWidth={3} className="mt-1 shrink-0 text-navy/50" />{item}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08} className="rounded-[26px] border border-navy/15 bg-transparent p-6 md:p-8">
                <div className="flex items-center justify-between"><h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy">{c.technology.planned}</h3><span className={`rounded-full px-3 py-1 text-[8px] font-bold uppercase tracking-[0.12em] ${statusTone.planned}`}>{statusText("planned")}</span></div>
                <ul className="mt-6 space-y-3">
                  {c.technology.plannedItems.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-navy/50"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-navy/30" />{item}</li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal className="mt-16">
              <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-navy/40">{c.technology.diagrams}</h3>
              <div className="grid gap-5 lg:grid-cols-2">
                {[photos.systemArchitecture, photos.hardwareControl].map((photo, index) => (
                  <Photo key={photo.src} src={photo.src} alt={photo.alt[lang]} caption={c.technology.diagramCaptions[index]} className="h-[290px] rounded-[24px] bg-white md:h-[390px]" imageClassName="object-contain p-2" />
                ))}
              </div>
            </Reveal>

            <h3 className="mb-6 mt-16 text-xs font-bold uppercase tracking-[0.16em] text-navy/40">{c.technology.modules}</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {techModules.map((module, index) => {
                const Icon = techIcons[index];
                return (
                  <Reveal key={module.title.en} delay={index * 0.04} className="h-full">
                    <div className="group h-full rounded-[24px] border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-card md:p-7">
                      <div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-cream text-navy transition group-hover:bg-yellow"><Icon size={20} strokeWidth={1.7} /></span><span className="text-[10px] font-bold text-navy/20">0{index + 1}</span></div>
                      <h4 className="mt-7 text-lg font-bold leading-6 tracking-[-0.025em] text-navy">{module.title[lang]}</h4>
                      <p className="mt-3 text-sm leading-6 text-navy/50">{module.text[lang]}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-12">
              <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-navy/40">{c.technology.gallery}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[photos.controlBox, photos.sensorDevice, photos.circuit, photos.open].map((photo, index) => (
                  <Photo key={photo.src} src={photo.src} alt={photo.alt[lang]} caption={c.technology.captions[index]} className="h-[280px] rounded-[24px]" imageClassName={index === 3 ? "object-[center_35%]" : ""} />
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-16 overflow-hidden rounded-[28px] bg-mist">
              <div className="grid lg:grid-cols-[0.85fr_1.5fr]">
                <div className="border-b border-navy/10 p-7 lg:border-b-0 lg:border-r md:p-10">
                  <ShieldCheck size={34} strokeWidth={1.5} className="text-navy" />
                  <h3 className="mt-6 text-2xl font-bold leading-tight tracking-[-0.04em] text-navy">{c.technology.privacyTitle}</h3>
                </div>
                <div className="grid sm:grid-cols-3">
                  {c.technology.privacy.map((item, index) => {
                    const icons = [UserCheck, Laptop, Check];
                    const Icon = icons[index];
                    return <div key={item.title} className="border-b border-navy/10 p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 md:p-7"><Icon size={20} className="text-navy/60" /><h4 className="mt-5 text-sm font-bold text-navy">{item.title}</h4><p className="mt-3 text-xs leading-6 text-navy/55">{item.text}</p></div>;
                  })}
                </div>
              </div>
              <p className="border-t border-navy/10 px-7 py-5 text-[11px] leading-5 text-navy/45 md:px-10">{c.technology.disclaimer}</p>
            </Reveal>
          </div>
        </section>

        <section id="collection" className={`${sectionClass} bg-white`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.collection.eyebrow} title={c.collection.title} intro={c.collection.intro} className="max-w-3xl" />
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {products.map((product, index) => (
                <Reveal key={product.name} delay={index * 0.07} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-card">
                    <div className={`relative h-[300px] overflow-hidden ${index === 0 ? "bg-[#EDE4D7]" : index === 1 ? "bg-lilac" : "bg-mist"}`}>
                      {product.image === "concept" ? (
                        <div className="relative flex h-full items-end justify-center px-8 pt-12">
                          <EmotionFace id="happiness" color="#F5C842" className="absolute left-[13%] top-12 z-10 w-28 -rotate-12" />
                          <EmotionFace id="calm" color="#65BFA0" className="absolute right-[10%] top-20 z-10 w-24 rotate-12" />
                          <PackageArt color="#A68AD8" soft="#EEE5FF" name="Creative" />
                        </div>
                      ) : (
                        <>
                          <Photo src={product.image === "crochet" ? photos.crochet.src : photos.smart.src} alt={product.image === "crochet" ? photos.crochet.alt[lang] : photos.smart.alt[lang]} className="h-full" imageClassName="object-center" />
                          {product.image === "crochet" && (
                            <>
                              <Photo src={photos.monkey.src} alt={photos.monkey.alt[lang]} className="absolute right-4 top-16 h-24 w-24 rounded-2xl border-4 border-white bg-white shadow-lg" />
                              <Photo src={photos.pig.src} alt={photos.pig.alt[lang]} className="absolute bottom-16 right-4 h-24 w-24 rounded-2xl border-4 border-white bg-white shadow-lg" />
                            </>
                          )}
                        </>
                      )}
                      <span className={`pointer-events-none absolute left-4 top-4 rounded-full px-3 py-2 text-[8px] font-bold uppercase tracking-[0.12em] ${index === 2 ? "bg-navy text-white" : statusTone[product.status]}`}>{statusText(product.status)}</span>
                      <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-2 text-[8px] font-bold tracking-[0.12em] text-navy/55 backdrop-blur">{index === 0 ? c.collection.handmade : index === 1 ? c.collection.conceptVisual : c.collection.smart}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div><h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy">{product.name}</h3><p className="mt-2 text-xs font-semibold text-navy/45">{product.subtitle[lang]}</p></div>
                        <div className="text-right">
                          <span className="inline-block rounded-xl bg-yellow px-3 py-2 text-lg font-extrabold tracking-[-0.04em] text-navy">{product.price}</span>
                          <span className="mt-1.5 block text-[8px] font-bold uppercase tracking-[0.1em] text-navy/35">{c.collection.priceNote}</span>
                        </div>
                      </div>
                      <p className="mt-5 text-sm leading-7 text-navy/55">{product.text[lang]}</p>
                      <div className="mt-5 space-y-3 border-t border-navy/10 pt-4">
                        {product.features.map((feature) => <div key={feature.en} className="flex items-center gap-3 text-xs font-medium text-navy/65"><span className="grid h-5 w-5 place-items-center rounded-full bg-mint text-navy"><Check size={11} strokeWidth={3} /></span>{feature[lang]}</div>)}
                      </div>
                      <div className="mt-auto border-t border-navy/10 pt-4">
                        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-navy/35">{c.collection.targetLabel}</p>
                        <p className="mt-1.5 text-xs font-semibold text-navy/65">{product.target[lang]}</p>
                        <p className="mt-3 text-[11px] leading-5 text-navy/40">{product.statusNote[lang]}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 overflow-hidden rounded-[30px] bg-white shadow-card">
              <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-3 md:p-4">
                  <ModelViewer
                    key={activeModel}
                    src={activeModel === "character" ? "/models/moodex-character-draco.glb" : "/models/moodex-blindbox.glb"}
                    alt={activeModel === "character" ? c.media.modelAlt : c.media.machineAlt}
                    loadingLabel={c.media.modelLoading}
                  />
                </div>
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <div className="flex gap-2">
                    {(["character", "machine"] as const).map((key) => (
                      <button
                        key={key}
                        onClick={() => setActiveModel(key)}
                        className={`rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] transition ${activeModel === key ? "bg-navy text-white" : "bg-cream text-navy/50 hover:text-navy"}`}
                      >
                        {key === "character" ? c.media.tabCharacter : c.media.tabMachine}
                      </button>
                    ))}
                  </div>
                  <span className="mt-5 w-fit rounded-full bg-lilac px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-navy/60">{activeModel === "character" ? c.media.modelBadge : c.media.machineBadge}</span>
                  <h3 className="mt-5 text-3xl font-extrabold tracking-[-0.05em] text-navy md:text-4xl">{activeModel === "character" ? c.media.modelTitle : c.media.machineTitle}</h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-navy/55">{activeModel === "character" ? c.media.modelText : c.media.machineText}</p>
                  <p className="mt-6 flex items-center gap-2 border-t border-navy/10 pt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-navy/40"><Cuboid size={16} />{c.media.modelHint}</p>
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-8">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.media.dollTitle}</h3>
                <p className="text-xs font-semibold text-navy/40">{c.media.dollSub}</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {dolls.map((doll, index) => (
                  <Reveal key={doll.name} delay={index * 0.04} className="h-full">
                    <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-cream">
                      <Photo src={doll.src} alt={`${doll.name} — ${doll.tag[lang]}`} className="h-[180px]" imageClassName="object-cover object-center" />
                      <div className="flex flex-1 flex-col p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-extrabold text-navy">{doll.name}</h4>
                          <span className="shrink-0 rounded-full bg-white px-2 py-1 text-[7px] font-bold uppercase tracking-[0.06em] text-navy/45">{doll.tag[lang]}</span>
                        </div>
                        <p className="mt-2 text-[11px] leading-5 text-navy/50">{doll.text[lang]}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-6 flex items-start gap-3 rounded-[20px] border border-navy/10 p-5">
              <PackageOpen size={18} className="mt-0.5 shrink-0 text-navy/45" />
              <p className="text-[11px] leading-6 text-navy/45">{c.collection.note}</p>
            </Reveal>
          </div>
        </section>

        <section id="lab" className={`${sectionClass} bg-navy`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.lab.eyebrow} title={c.lab.title} intro={c.lab.intro} dark className="max-w-3xl" />
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {labProjects.map((project, index) => {
                const Icon = labIcons[index];
                const photo = photos[project.photo as keyof typeof photos];
                return (
                  <Reveal key={project.number} delay={index * 0.05}>
                    <article className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.055]">
                      <div className="relative">
                        <Photo src={photo.src} alt={photo.alt[lang]} className="h-[270px] md:h-[330px]" imageClassName="object-center" />
                        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-2 text-[8px] font-bold tracking-[0.15em] text-white backdrop-blur">{c.lab.prototype} · {project.number}</span>
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="flex items-center justify-between gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-yellow text-navy"><Icon size={20} /></span><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/35">{project.tag[lang]}</span></div>
                        <h3 className="mt-6 text-2xl font-bold tracking-[-0.04em] text-white">{project.title[lang]}</h3>
                        <p className="mt-4 text-sm leading-7 text-white/50">{project.text[lang]}</p>
                        <p className="mt-5 border-t border-white/10 pt-4 text-[10px] text-white/30">{project.caption[lang]}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-6 overflow-hidden rounded-[28px] bg-white p-3 md:p-4">
              <div className="flex flex-col justify-between gap-1 px-3 pb-4 pt-2 md:flex-row md:items-center">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy">{c.lab.roadmap}</h3>
                <p className="text-[11px] text-navy/40">{c.lab.roadmapNote}</p>
              </div>
              <Photo src={photos.interactiveRoadmap.src} alt={photos.interactiveRoadmap.alt[lang]} className="h-[240px] rounded-[20px] bg-cream sm:h-[340px] lg:h-[560px]" imageClassName="object-contain" />
            </Reveal>

            <Reveal className="mt-6 flex flex-col gap-4 rounded-[24px] bg-yellow p-7 text-navy md:flex-row md:items-center md:p-9">
              <Sparkles className="shrink-0" size={28} />
              <div><h3 className="text-xl font-bold tracking-[-0.03em]">{c.lab.connection}</h3><p className="mt-2 max-w-5xl text-sm leading-7 text-navy/65">{c.lab.connectionText}</p></div>
            </Reveal>
          </div>
        </section>

        <section id="business" className={`${sectionClass} bg-white`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.business.eyebrow} title={c.business.title} intro={c.business.intro} className="max-w-3xl" />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {c.business.revenues.map((revenue, index) => {
                const Icon = revenueIcons[index];
                return (
                  <Reveal key={revenue.n} delay={index * 0.06} className="h-full">
                    <div className="h-full rounded-[26px] border border-navy/10 p-7 md:p-8">
                      <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream text-navy"><Icon size={22} strokeWidth={1.7} /></span><span className="text-xs font-bold text-navy/25">{revenue.n}</span></div>
                      <h3 className="mt-9 text-2xl font-bold tracking-[-0.04em] text-navy">{revenue.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-navy/50">{revenue.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-16 rounded-[30px] bg-cream p-7 md:p-10">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end"><h3 className="text-2xl font-bold tracking-[-0.04em] text-navy">{c.business.path}</h3><p className="text-sm text-navy/45">{c.business.pathSub}</p></div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {products.map((product, index) => (
                  <div key={product.name} className="relative flex items-center gap-4 rounded-2xl bg-white p-4 md:p-5">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-extrabold ${index === 0 ? "bg-mint" : index === 1 ? "bg-lilac" : "bg-yellow"}`}>0{index + 1}</span>
                    <div><h4 className="text-sm font-extrabold text-navy">{product.name}</h4><p className="mt-1 text-[11px] text-navy/45">{c.business.pathItems[index]}</p></div>
                    {index < 2 && <ChevronRight size={17} className="absolute -right-[18px] z-10 hidden text-navy/25 md:block" />}
                  </div>
                ))}
              </div>
              <p className="mt-7 text-center text-[10px] font-bold uppercase tracking-[0.13em] text-navy/35">{c.business.value}</p>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.business.audienceTitle}</h3>
              <div className="mt-6 divide-y divide-navy/10 rounded-[22px] border border-navy/10 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
                {c.business.audience.map((item, index) => {
                  const Icon = audienceIcons[index];
                  return (
                    <div key={item.role} className="flex gap-3 p-5">
                      <Icon size={18} strokeWidth={1.7} className="mt-0.5 shrink-0 text-navy/50" />
                      <div>
                        <h4 className="text-xs font-extrabold uppercase tracking-[0.1em] text-navy">{item.role}</h4>
                        <p className="mt-1.5 text-[11px] leading-5 text-navy/50">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <div className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
              <Reveal>
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.business.competitionTitle}</h3>
                <div className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
                  {c.business.competition.map((item) => (
                    <div key={item.name} className="grid gap-1 py-4 sm:grid-cols-[0.7fr_1.3fr] sm:gap-4">
                      <h4 className="text-sm font-extrabold text-navy">{item.name}</h4>
                      <p className="text-xs leading-6 text-navy/50">{item.gap}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-l-2 border-yellow pl-4 text-xs leading-6 text-navy/60">{c.business.competitionNote}</p>
              </Reveal>
              <Reveal delay={0.08} className="rounded-[26px] bg-navy p-7 text-white md:p-8">
                <h3 className="text-lg font-extrabold tracking-[-0.03em]">{c.business.routeTitle}</h3>
                <ol className="mt-6 space-y-4">
                  {c.business.route.map((stage, index) => (
                    <li key={stage} className="flex items-center gap-4">
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-extrabold ${index === 0 ? "bg-yellow text-navy" : "bg-white/10 text-white/60"}`}>0{index + 1}</span>
                      <span className="text-sm font-semibold text-white/85">{stage}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-white/10 pt-5 text-[11px] leading-6 text-white/40">{c.business.routeNote}</p>
              </Reveal>
            </div>

            <Reveal className="mt-12">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.business.costTitle}</h3>
                <p className="max-w-md text-[11px] leading-5 text-navy/40">{c.business.costNote}</p>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {c.business.costs.map((cost, index) => {
                  const Icon = costIcons[index];
                  return (
                    <div key={cost.name} className="rounded-[22px] border border-navy/10 p-5">
                      <Icon size={19} strokeWidth={1.7} className="text-navy/50" />
                      <h4 className="mt-4 text-sm font-extrabold text-navy">{cost.name}</h4>
                      <p className="mt-2 text-[11px] leading-5 text-navy/45">{cost.note}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <div className="mt-14 border-t border-navy/10 pt-12">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.business.campusTitle}</h3>
                <p className="text-xs font-semibold text-navy/40">{c.business.campusSub}</p>
              </div>
              <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
                <Reveal className="flex flex-col justify-center">
                  <ol className="space-y-4">
                    {c.business.campusSteps.map((step, index) => {
                      const Icon = campusIcons[index];
                      return (
                        <li key={step.title} className="flex gap-4 rounded-[20px] bg-cream p-4 md:p-5">
                          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${index === 0 ? "bg-yellow text-navy" : "bg-white text-navy"}`}><Icon size={18} strokeWidth={1.8} /></span>
                          <div>
                            <h4 className="text-sm font-extrabold text-navy">{step.title}</h4>
                            <p className="mt-1.5 text-xs leading-6 text-navy/50">{step.text}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-5 border-l-2 border-yellow pl-4 text-xs leading-6 text-navy/60">{c.business.campusNote}</p>
                </Reveal>
                <Reveal delay={0.08} className="rounded-[26px] bg-cream p-3 md:p-4">
                  <div className="flex flex-col justify-between gap-1 px-2 pb-4 pt-1 md:flex-row md:items-center">
                    <h4 className="text-xs font-extrabold uppercase tracking-[0.12em] text-navy">{c.business.campusCaption}</h4>
                  </div>
                  <Photo src={photos.campusEcosystem.src} alt={photos.campusEcosystem.alt[lang]} className="h-[280px] rounded-[18px] bg-white sm:h-[400px] lg:h-[520px]" imageClassName="object-contain" />
                </Reveal>
              </div>
            </div>

            <div className="mt-14 border-t border-navy/10 pt-12">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
                <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-navy md:text-3xl">{c.business.scenes}</h3>
                <p className="max-w-xl text-xs font-semibold text-navy/40">{c.business.scenesIntro}</p>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {scenarios.map((scene, index) => {
                  const Icon = sceneIcons[index];
                  return (
                    <Reveal key={scene.image} delay={index * 0.05}>
                      <article className="group relative overflow-hidden rounded-[28px] bg-cream">
                        <Photo src={`/images/scenes/${scene.image}-concept.webp`} alt={`${scene.name[lang]} — ${lang === "en" ? "AI application concept" : "AI 应用场景概念"}`} className="h-[320px] md:h-[390px]" />
                        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-2 text-[8px] font-bold tracking-[0.13em] text-white backdrop-blur">{c.business.ai}</span>
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/75 to-transparent p-6 pt-20 text-white md:p-8 md:pt-24">
                          <div className="flex items-center gap-3"><Icon size={22} className="text-yellow" /><h3 className="text-2xl font-bold tracking-[-0.04em]">{scene.name[lang]}</h3></div>
                          <p className="mt-2 max-w-md text-xs leading-6 text-white/60 md:text-sm">{scene.text[lang]}</p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="progress" className={`${sectionClass} bg-cream`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.progress.eyebrow} title={c.progress.title} intro={c.progress.intro} className="max-w-3xl" />
            <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
              <div>
                {timeline.map((item, index) => (
                  <Reveal key={item.title.en} delay={Math.min(index * 0.03, 0.15)}>
                    <div className="relative grid grid-cols-[40px_1fr] gap-5 pb-9 md:grid-cols-[52px_1fr] md:gap-7">
                      {index < timeline.length - 1 && <span className="absolute bottom-0 left-[19px] top-10 w-px bg-navy/15 md:left-[25px]" />}
                      <span className={`relative z-10 grid h-10 w-10 place-items-center rounded-full border text-[10px] font-extrabold md:h-[52px] md:w-[52px] ${index === 6 ? "border-yellow bg-yellow text-navy" : item.status === "planned" ? "border-navy/20 bg-white text-navy/40" : "border-navy bg-navy text-white"}`}>{index === 6 ? `0${index + 1}` : item.status === "planned" ? `0${index + 1}` : <Check size={15} />}</span>
                      <div className="border-b border-navy/10 pb-8">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className={`text-xl font-bold tracking-[-0.035em] md:text-2xl ${item.status === "planned" ? "text-navy/60" : "text-navy"}`}>{item.title[lang]}</h3>
                          <span className={`rounded-full px-3 py-1 text-[8px] font-bold uppercase tracking-[0.12em] ${index === 6 ? "bg-yellow text-navy" : statusTone[item.status]}`}>{index === 6 ? c.progress.current : statusText(item.status)}</span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-navy/50">{item.text[lang]}</p>
                        {index === 6 && <p className="mt-3 text-xs font-bold text-navy/65">{c.progress.date}</p>}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Reveal>
                  <Photo src={photos.circuit.src} alt={photos.circuit.alt[lang]} caption={c.progress.photo} className="h-[310px] rounded-[28px] md:h-[390px]" />
                  <div className="relative mt-5 overflow-hidden rounded-[28px] bg-yellow p-7 text-navy md:p-9">
                    <FileCheck2 size={35} strokeWidth={1.5} />
                    <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.16em] text-navy/45">{c.progress.patent}</p>
                    <p className="mt-3 text-4xl font-extrabold tracking-[-0.06em]">{c.progress.date}</p>
                    <h3 className="mt-5 text-xl font-bold leading-7 tracking-[-0.025em]">{c.progress.patentTitle}</h3>
                    <p className="mt-4 text-sm leading-7 text-navy/60">{c.progress.patentText}</p>
                    <span className="absolute -bottom-8 -right-5 text-[130px] font-extrabold leading-none text-navy/[0.05]">IP</span>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="team" className={`${sectionClass} bg-white`}>
          <div className={containerClass}>
            <SectionHeading eyebrow={c.team.eyebrow} title={c.team.title} intro={c.team.intro} className="max-w-3xl" />
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {teamMembers.map((member, index) => {
                const photo = member.photo === "lu" ? photos.lu : photos.zhang;
                return (
                  <Reveal key={member.name} delay={index * 0.08}>
                    <article className={`overflow-hidden rounded-[30px] ${index === 0 ? "bg-mist" : "bg-lilac"}`}>
                      <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
                        <Photo src={photo.src} alt={photo.alt[lang]} className="h-[360px] sm:h-full sm:min-h-[470px]" imageClassName="object-top" />
                        <div className="flex flex-col p-7 md:p-8">
                          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-navy/40">CO-FOUNDER · 0{index + 1}</span>
                          <h3 className="mt-6 text-3xl font-extrabold tracking-[-0.05em] text-navy">{lang === "en" ? member.name : member.chineseName}</h3>
                          <p className="mt-1 text-xs font-semibold text-navy/40">{lang === "en" ? member.chineseName : member.name}</p>
                          <p className="mt-5 text-sm font-bold leading-6 text-navy">{member.role[lang]}</p>
                          <p className="mt-2 text-xs leading-5 text-navy/45">{member.school[lang]}</p>
                          <p className="mt-6 text-sm leading-7 text-navy/55">{member.text[lang]}</p>
                          <p className="mt-4 text-sm font-semibold leading-7 text-navy/70">{member.first[lang]}</p>
                          <div className="mt-auto flex flex-wrap gap-2 pt-7">{member.skills.map((skill) => <span key={skill.en} className="rounded-full bg-white/65 px-3 py-2 text-[9px] font-bold text-navy/55">{skill[lang]}</span>)}</div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="mt-6 grid overflow-hidden rounded-[30px] bg-navy lg:grid-cols-[1.4fr_0.6fr]">
              <Photo src={photos.teamWorking.src} alt={photos.teamWorking.alt[lang]} className="h-[350px] md:h-[480px]" />
              <div className="flex flex-col justify-center p-8 md:p-10">
                <Users size={28} className="text-yellow" />
                <h3 className="mt-7 text-2xl font-bold tracking-[-0.04em] text-white">{c.team.work}</h3>
                <p className="mt-5 text-sm leading-7 text-white/50">{c.team.workText}</p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-navy px-5 pb-8 pt-20 sm:px-8 md:pt-28 lg:px-12">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[450px] w-[800px] -translate-x-1/2 rounded-[100%] bg-yellow/[0.06] blur-2xl" />
        <div className={`${containerClass} relative`}>
          <div className="grid gap-12 border-t border-white/10 pt-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <Reveal>
              <img src={asset(photos.logo.src)} alt={photos.logo.alt[lang]} loading="lazy" className="h-32 w-32 rounded-[26px] object-cover" />
              <p className="mt-6 text-xs leading-6 text-white/40">{c.footer.conrad}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="text-[clamp(2.8rem,6vw,5.8rem)] font-extrabold leading-[0.95] tracking-[-0.065em] text-white">{c.footer.line1}</h2>
              <p className="mt-6 text-xl font-semibold text-yellow md:text-2xl">{c.footer.line2}</p>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/45 md:text-base">{c.footer.text}</p>
            </Reveal>
          </div>
          <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-7 text-[10px] font-semibold uppercase tracking-[0.13em] text-white/30 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 EMOGY · MOODEX</span>
            <a href="#home" className="inline-flex items-center gap-2 text-white/55 transition hover:text-yellow">{c.footer.top}<ArrowUp size={14} /></a>
          </div>
        </div>
      </footer>
    </LightboxProvider>
  );
}
