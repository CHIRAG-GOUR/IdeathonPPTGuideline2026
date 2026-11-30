"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { deck } from "@/content/masterclass";
import { Section } from "../ui";
import { Flashcards } from "../Illustrations";

// The terms seniors asked to be explicit about get a highlight.
const KEY = new Set(["Customer", "Target audience", "MVP"]);

/** Startup words, each with a simple meaning and the SipBuddy example. */
export default function Terms() {
  const d = deck.terms;
  return (
    <Section id="terms" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<Flashcards />}>
      <p className="-mt-3 mb-5 text-[16px] sm:text-[17px] font-semibold text-[color:var(--mc-sub)]">{d.lead}</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {d.list.map((t, i) => {
          const key = KEY.has(t.term);
          return (
            <motion.div
              key={t.term}
              initial={{ opacity: 0, y: 24, rotateX: -12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: 0.05 + i * 0.05, type: "spring", bounce: 0.3 }}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl border p-3.5 shadow-[0_18px_40px_-28px_rgba(60,50,160,0.5)] ${
                key ? "bg-white border-coral/50 ring-2 ring-coral/20" : "bg-white/90 border-white"
              }`}
            >
              {key && (
                <span className="absolute -top-2 right-3 inline-flex items-center gap-1 rounded-full bg-coral px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-white">
                  <Star size={9} fill="currentColor" /> Key word
                </span>
              )}
              <p className="font-display text-[14px] font-extrabold uppercase text-ink leading-tight">{t.term}</p>
              {"full" in t && t.full && <p className="font-mono text-[10px] font-semibold text-coral-deep mt-0.5">{t.full}</p>}
              <p className="mt-1.5 text-[13px] font-medium text-ink-soft leading-snug">{t.means}</p>
              <div className="mt-2 pt-2 border-t border-dashed border-ink/10">
                <p className="text-[12.5px] leading-snug text-ink">
                  <span className="font-bold text-coral-deep">SipBuddy: </span>
                  {t.eg}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
