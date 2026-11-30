"use client";

import { motion } from "framer-motion";
import { UserRound, CircleAlert, Lightbulb, ArrowRight } from "lucide-react";
import { deck } from "@/content/masterclass";
import { Section, Card, Reveal, Label } from "../ui";
import ImageSlot from "../ImageSlot";
import { BottleArt } from "../Illustrations";

const icons = [UserRound, CircleAlert, Lightbulb];
const tints = ["#e5e3ff", "#ffe3ea", "#dcf6ee"];

/** Introduces the ONE example used on every page: SipBuddy. */
export default function Example() {
  const d = deck.example;
  return (
    <Section id="example" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<BottleArt />}>
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
        <div className="flex flex-col gap-3">
          {d.story.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.k} delay={0.1 + i * 0.12}>
                <Card className="p-5 flex gap-4 items-start">
                  <span className="w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center text-ink" style={{ background: tints[i] }}>
                    <Icon size={21} />
                  </span>
                  <div>
                    <Label>{s.k}</Label>
                    <p className={`mt-1 leading-snug text-ink ${i === 2 ? "text-[19px] font-extrabold" : "text-[17px] font-semibold"}`}>{s.v}</p>
                  </div>
                </Card>
              </Reveal>
            );
          })}

          <Reveal delay={0.5}>
            <div className="rounded-3xl bg-coral-soft/85 border border-coral/30 p-4 sm:p-5">
              <p className="text-[15px] font-bold text-ink">{d.follow}</p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {d.journey.map((j, i) => (
                  <span key={j} className="flex items-center gap-1.5">
                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false, amount: 0.8 }}
                      transition={{ delay: 0.6 + i * 0.07, type: "spring", bounce: 0.5 }}
                      className="rounded-full bg-white border border-line px-2.5 py-1 text-[12.5px] font-bold text-ink"
                    >
                      {j}
                    </motion.span>
                    {i < d.journey.length - 1 && <ArrowRight size={13} className="text-coral" />}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* The product */}
        <Reveal delay={0.25} className="min-h-[360px]">
          <div className="relative h-full min-h-[360px]">
            <ImageSlot src={d.image.src} label={d.image.label} className="w-full h-full min-h-[360px]" />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ delay: 0.6 }}
              className="absolute left-4 top-4 rounded-2xl bg-white/95 px-4 py-2 shadow-md"
            >
              <p className="font-display text-[20px] font-extrabold text-ink leading-none">SipBuddy</p>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-coral-deep mt-1">Our class example</p>
            </motion.div>
            {["Glows", "Beeps", "Every 45 min"].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ delay: 0.8 + i * 0.15, type: "spring", bounce: 0.5 }}
                className="absolute right-4 rounded-full bg-coral text-white px-3 py-1 text-[12.5px] font-bold shadow-md"
                style={{ top: `${30 + i * 16}%` }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
