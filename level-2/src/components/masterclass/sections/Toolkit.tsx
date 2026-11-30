"use client";

import { motion } from "framer-motion";
import { ExternalLink, Presentation, Clock, ShieldCheck, ArrowRight, Check } from "lucide-react";
import { deck } from "@/content/masterclass";
import { Section, Card, Reveal, Label } from "../ui";
import { Toolbox } from "../Illustrations";

/** The realistic toolkit: the 4 tools students actually use today. */
export default function Toolkit() {
  const d = deck.toolkit;
  return (
    <Section id="toolkit" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<Toolbox />}>
      <p className="-mt-3 mb-5 text-[16px] sm:text-[17px] font-semibold text-[color:var(--mc-sub)]">{d.lead}</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {d.today.map((t, i) => (
          <motion.a
            key={t.name}
            href={t.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.1 + i * 0.1, type: "spring", bounce: 0.35 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-white/95 border border-white p-5 shadow-[0_24px_60px_-30px_rgba(60,50,160,0.6)]"
          >
            <span className="absolute top-4 right-4 font-display text-[40px] font-extrabold leading-none text-ink/[0.06]">{i + 1}</span>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=64`} alt="" className="w-9 h-9 rounded-xl bg-white p-1 border border-line" />
              <span className="inline-flex items-center gap-1 rounded-full bg-[#dcf6ee] text-[#1f7a5a] px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide">
                <Check size={11} strokeWidth={3} /> Use today
              </span>
            </div>
            <p className="mt-3 font-display text-[17px] font-extrabold uppercase text-ink leading-tight">{t.name}</p>
            <p className="mt-1 text-[14px] font-semibold text-ink-soft">{t.use}</p>
            {"alt" in t && t.alt && <p className="mt-0.5 text-[12.5px] font-medium text-ink-soft">{t.alt}</p>}
            <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-bold text-coral group-hover:gap-2 transition-all">
              Open <ExternalLink size={12} />
            </span>
          </motion.a>
        ))}
      </div>

      <div className="mt-4 grid md:grid-cols-[1fr_1fr_1.6fr] gap-3">
        <Reveal delay={0.4}>
          <Card className="h-full p-4">
            <Label className="flex items-center gap-2">
              <Presentation size={14} className="text-[#4b47a8]" /> Teacher demo only
            </Label>
            <ul className="mt-2 space-y-1">
              {d.demo.map((x) => (
                <li key={x} className="text-[14px] font-semibold text-ink">{x}</li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <Reveal delay={0.5}>
          <Card className="h-full p-4">
            <Label className="flex items-center gap-2">
              <Clock size={14} className="text-ink-soft" /> Later / older students
            </Label>
            <ul className="mt-2 space-y-1">
              {d.later.map((x) => (
                <li key={x} className="text-[14px] font-semibold text-ink">{x}</li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <Reveal delay={0.6}>
          <div className="h-full rounded-3xl bg-coral-soft/90 border border-coral/30 p-4">
            <p className="flex items-center gap-2 font-display text-[12.5px] font-extrabold uppercase text-coral-deep">
              <ShieldCheck size={15} /> AI is an enabler, not a substitute
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {d.principle.map((w, i) => (
                <span key={w} className="flex items-center gap-1.5">
                  <span className={`rounded-full px-3 py-1 text-[13px] font-bold ${i === 0 ? "bg-coral text-white" : "bg-white text-ink border border-line"}`}>{w}</span>
                  {i < d.principle.length - 1 && <ArrowRight size={14} className="text-coral" />}
                </span>
              ))}
            </div>
            <p className="mt-2 text-[13px] font-medium text-ink leading-snug">{d.aiNote}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
