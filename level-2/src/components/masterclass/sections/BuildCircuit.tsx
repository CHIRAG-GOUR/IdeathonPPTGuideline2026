"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Radar, Cpu, Lightbulb, BatteryCharging, TableProperties } from "lucide-react";
import { deck } from "@/content/masterclass";
import { circuitTools } from "@/content/tools";
import { Section, Card, Reveal, Label } from "../ui";
import ToolPlayer from "../ToolPlayer";
import DataTable from "../Table";
import { ChipPulse } from "../Illustrations";

const nodeIcons = [Radar, Cpu, Lightbulb];
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** SipBuddy: tilt sensor → Arduino → LED + buzzer, with power feeding the brain. */
function BlockDiagram() {
  const d = deck.circuit;
  return (
    <div className="relative">
      <svg viewBox="0 0 600 190" className="w-full h-auto" aria-hidden>
        {["M150 60 H225", "M375 60 H450", "M300 150 V100"].map((p) => (
          <g key={p}>
            <path d={p} stroke="#26245c" strokeOpacity="0.15" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d={p} stroke="#f0547a" strokeWidth="3" fill="none" strokeDasharray="6 6" strokeLinecap="round" style={{ animation: "mc-dash 0.8s linear infinite" }} />
          </g>
        ))}
      </svg>
      {d.diagram.map((n, i) => {
        const Icon = nodeIcons[i];
        const left = ["0%", "37.5%", "75%"][i];
        return (
          <motion.div
            key={n.key}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.6 }}
            transition={{ delay: 0.2 + i * 0.15, type: "spring", bounce: 0.4 }}
            className="absolute top-[5%] w-[25%] h-[53%] rounded-2xl bg-white border border-line shadow-md flex flex-col items-center justify-center text-center px-1"
            style={{ left }}
          >
            <motion.span animate={i === 1 ? { scale: [1, 1.15, 1] } : {}} transition={{ repeat: Infinity, duration: 1.4 }}>
              <Icon size={19} className={i === 1 ? "text-coral" : "text-ink"} />
            </motion.span>
            <span className="font-display text-[11.5px] font-extrabold uppercase text-ink mt-0.5">{n.label}</span>
            <span className="text-[10.5px] font-semibold text-ink-soft leading-tight">{n.eg}</span>
          </motion.div>
        );
      })}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ delay: 0.7 }}
        className="absolute left-[31%] w-[38%] top-[79%] h-[21%] rounded-xl bg-coral-soft border border-coral/30 flex items-center justify-center gap-1.5"
      >
        <BatteryCharging size={15} className="text-coral-deep" />
        <span className="font-display text-[10.5px] font-extrabold uppercase text-ink">{d.power}</span>
      </motion.div>
    </div>
  );
}

export default function BuildCircuit() {
  const d = deck.circuit;
  const total = d.parts.reduce((s, p) => s + p.qty * p.price, 0);
  return (
    <Section id="build-circuit" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<ChipPulse />}>
      <div className="grid lg:grid-cols-[1.05fr_1fr] gap-4">
        <div className="flex flex-col gap-3">
          <Reveal delay={0.1}>
            <Card className="px-4 pt-3 pb-3">
              <BlockDiagram />
              <p className="mt-2 flex items-start gap-1.5 text-[11.5px] font-semibold text-coral-deep leading-snug">
                <ShieldAlert size={14} className="shrink-0 mt-px" /> {d.safety}
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="rounded-3xl bg-white/85 border border-white p-3.5 shadow-[0_24px_60px_-30px_rgba(60,50,160,0.45)]">
              <Label className="flex items-center gap-2 mb-2">
                <TableProperties size={14} className="text-coral" /> {d.partsTitle}
              </Label>
              <DataTable
                head={["Part", "Qty", "₹ each", "Why we need it"]}
                widths="1.25fr 0.45fr 0.6fr 1.7fr"
                align={["left", "center", "right", "left"]}
                dense
                rows={d.parts.map((p) => [p.part, p.qty, inr(p.price), p.why])}
                foot={["Prototype total", "", inr(total), ""]}
              />
              <p className="mt-1.5 text-[11px] font-medium text-ink-soft leading-snug">{d.priceNote}</p>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-3">
          <Reveal delay={0.15}>
            <ToolPlayer tools={circuitTools} label="Circuit tools" />
          </Reveal>
          <Reveal delay={0.3}>
            <Card className="px-4 py-3">
              <Label>Workflow: you do it</Label>
              <ol className="mt-1.5 grid sm:grid-cols-2 gap-x-4 gap-y-1">
                {d.workflow.map((s, i) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="w-5 h-5 shrink-0 rounded-full bg-coral text-white font-mono text-[10px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-[12.5px] font-semibold text-ink leading-snug">{s}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
