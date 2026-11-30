"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ClipboardList } from "lucide-react";
import { deck } from "@/content/masterclass";
import { ClipboardTick } from "../Illustrations";
import { Section, Card, Reveal, Label } from "../ui";
import ImageSlot from "../ImageSlot";

type Mode = "example" | "team";

/** The Problem Card as a table: SipBuddy's filled example, or a live card for a team. */
export default function ProblemCard() {
  const d = deck.problemCard;
  const [mode, setMode] = useState<Mode>("example");
  const [values, setValues] = useState<string[]>(d.fields.map(() => ""));
  const filled = mode === "example" ? d.fields.length : values.filter((v) => v.trim()).length;

  return (
    <Section id="problem-card" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<ClipboardTick />}>
      <p className="-mt-3 mb-5 text-[16px] sm:text-[17px] font-semibold text-[color:var(--mc-sub)]">{d.lead}</p>

      <div className="grid lg:grid-cols-[1.65fr_1fr] gap-5 items-stretch">
        <Reveal delay={0.15}>
          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-coral text-white flex items-center justify-center">
                  <ClipboardList size={19} />
                </span>
                <p className="font-display text-[16px] font-extrabold uppercase text-ink leading-none">Problem Card</p>
              </div>
              {/* Mode switch */}
              <div className="relative flex rounded-full bg-[#eef0ff] p-1" role="tablist">
                {(["example", "team"] as Mode[]).map((m) => (
                  <button
                    key={m}
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`relative px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${mode === m ? "text-white" : "text-ink-soft hover:text-ink"}`}
                  >
                    {mode === m && <motion.span layoutId="pc-mode" className="absolute inset-0 rounded-full bg-coral" transition={{ type: "spring", bounce: 0.25 }} />}
                    <span className="relative">{m === "example" ? "SipBuddy example" : "Your team"}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1">
                  {d.fields.map((_, i) => (
                    <motion.span
                      key={i}
                      animate={{ backgroundColor: mode === "example" || values[i].trim() ? "#f0547a" : "rgba(38,36,92,0.12)" }}
                      className="w-5 h-1.5 rounded-full"
                    />
                  ))}
                </div>
                <span className="font-mono text-[12px] font-bold text-ink">{filled}/5</span>
                {mode === "team" && values.some((v) => v.trim()) && (
                  <button onClick={() => setValues(d.fields.map(() => ""))} className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink-soft hover:text-coral cursor-pointer">
                    <RotateCcw size={13} /> Clear
                  </button>
                )}
              </div>
            </div>

            {/* The table */}
            <div className="rounded-2xl overflow-hidden border border-line">
              <div className="grid grid-cols-[210px_1fr] bg-[#e5e3ff]/80">
                <div className="px-4 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">Question</div>
                <div className="px-4 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {mode === "example" ? "SipBuddy's answer" : "Your team's answer"}
                </div>
              </div>
              {d.fields.map((f, i) => {
                const isSuccess = i === d.fields.length - 1;
                return (
                  <div key={f.q} className={`grid grid-cols-[210px_1fr] border-t border-line items-center ${isSuccess ? "bg-coral-soft/50" : i % 2 ? "bg-[#f7f7ff]" : "bg-white"}`}>
                    <div className="px-4 py-2.5">
                      <p className="font-display text-[12.5px] font-extrabold uppercase text-ink leading-tight">{f.q}</p>
                      <p className="text-[12px] font-medium text-ink-soft">{f.hint}</p>
                    </div>
                    <div className="px-4 py-2">
                      <AnimatePresence mode="wait" initial={false}>
                        {mode === "example" ? (
                          <motion.p
                            key="ex"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ delay: i * 0.05 }}
                            className="text-[15.5px] font-semibold text-ink"
                          >
                            {f.example}
                          </motion.p>
                        ) : (
                          <motion.input
                            key="in"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            value={values[i]}
                            onChange={(e) => setValues((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
                            placeholder="Type your team's answer…"
                            className="w-full bg-transparent border-b-2 border-dashed border-ink/15 focus:border-coral outline-none py-1 text-[15.5px] font-semibold text-ink placeholder:text-ink/30 placeholder:font-medium"
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
            <Label className="mt-3 !normal-case !tracking-normal !text-[12.5px]">
              Not allowed in the Who box: &ldquo;everyone&rdquo; or &ldquo;society&rdquo;. Fill it on paper or here, with no AI.
            </Label>
          </Card>
        </Reveal>
        <Reveal delay={0.3} className="hidden lg:block">
          <ImageSlot src={deck.think.image.src} label={deck.think.image.label} className="w-full h-full min-h-[300px]" />
        </Reveal>
      </div>
    </Section>
  );
}
