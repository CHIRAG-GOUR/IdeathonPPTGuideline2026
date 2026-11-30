"use client";

import { motion } from "framer-motion";
import { HelpCircle, UserRound, MessagesSquare, Target, PencilLine, Sprout } from "lucide-react";
import { deck } from "@/content/masterclass";
import { Section, Card, Reveal, Label } from "../ui";
import { RootWhy } from "../Illustrations";

const icons = [HelpCircle, UserRound, MessagesSquare, Target];

/** Think block: no AI. A worked 5 Whys for SipBuddy, done on paper. */
export default function Think() {
  const d = deck.think;
  return (
    <Section id="think" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<RootWhy />}>
      <div className="grid lg:grid-cols-[1fr_1.15fr] gap-5">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            {d.concepts.map((c, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={c.title} delay={0.1 + i * 0.08}>
                  <Card className="h-full p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-2xl bg-[#e5e3ff] text-ink flex items-center justify-center">
                        <Icon size={19} />
                      </span>
                      <span className="font-mono text-[12px] font-bold text-coral">0{i + 1}</span>
                    </div>
                    <p className="mt-3 font-display text-[16px] font-extrabold uppercase text-ink">{c.title}</p>
                    <p className="mt-1 text-[14.5px] font-medium text-ink-soft leading-snug">{c.desc}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.45}>
            <div className="flex items-start gap-3 rounded-3xl bg-[#dcf6ee] border border-[#bfe8d8] px-5 py-4">
              <PencilLine size={22} className="text-[#1f7a5a] shrink-0 mt-0.5" />
              <p className="text-[16px] font-bold text-ink leading-snug">{d.independent}</p>
            </div>
          </Reveal>
        </div>

        {/* SipBuddy's 5 Whys ladder */}
        <Reveal delay={0.2}>
          <Card className="h-full p-5">
            <Label>{d.whysTitle}</Label>
            <div className="mt-3 rounded-2xl bg-coral-soft/80 border border-coral/30 px-4 py-2.5">
              <p className="text-[15px] font-bold text-ink">{d.start}</p>
            </div>
            <ol className="relative mt-2">
              <span className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-coral/60 to-[#4fb38f]/60" />
              {d.whys.map((w, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ delay: 0.3 + i * 0.12 }}
                  className="relative flex items-center gap-3 py-1.5"
                >
                  <span className="relative z-10 w-10 shrink-0 rounded-full bg-white border-2 border-coral text-coral font-display text-[10px] font-extrabold text-center py-1">
                    {i + 1}
                  </span>
                  <span className="font-mono text-[11.5px] font-bold text-coral-deep w-9 shrink-0">{w.q}</span>
                  <span className="text-[15px] font-semibold text-ink leading-snug">{w.a}</span>
                </motion.li>
              ))}
            </ol>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ delay: 1, type: "spring", bounce: 0.4 }}
              className="mt-2 flex items-center gap-2.5 rounded-2xl bg-[#dcf6ee] border border-[#bfe8d8] px-4 py-3"
            >
              <Sprout size={20} className="text-[#1f7a5a] shrink-0" />
              <p className="text-[15.5px] font-extrabold text-ink">{d.root}</p>
            </motion.div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
