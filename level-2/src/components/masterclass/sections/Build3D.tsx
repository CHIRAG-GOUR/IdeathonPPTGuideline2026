"use client";

import { BadgeInfo, Lightbulb, Ruler } from "lucide-react";
import { deck } from "@/content/masterclass";
import { build3dTools } from "@/content/tools";
import { Section, Reveal, Label } from "../ui";
import ImageSlot from "../ImageSlot";
import ToolPlayer from "../ToolPlayer";
import DataTable from "../Table";
import { Cube3D } from "../Illustrations";

/** Demo: modelling SipBuddy in Tinkercad, planned first in a table. */
export default function Build3D() {
  const d = deck.build3d;
  return (
    <Section id="build-3d" eyebrow={d.eyebrow} title={d.title} notes={d.notes} art={<Cube3D />}>
      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-5">
        <div className="flex flex-col gap-3">
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white/85 border border-white p-4 shadow-[0_24px_60px_-30px_rgba(60,50,160,0.45)]">
              <Label className="flex items-center gap-2 mb-2.5">
                <Ruler size={14} className="text-coral" /> {d.tableTitle}
              </Label>
              <DataTable
                head={["Part", "Tinkercad shape", "Size / note"]}
                widths="1fr 1.1fr 1.6fr"
                dense
                rows={d.steps.map((s) => [s.part, s.shape, s.size])}
              />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-3 gap-3">
              {d.angles.map((a) => (
                <div key={a.label} className="flex flex-col gap-1">
                  <ImageSlot src={a.src} label={`${a.label} view`} className="w-full aspect-[4/3]" rounded="rounded-2xl" />
                  <span className="text-center font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[color:var(--mc-sub)]">{a.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="flex gap-2.5 items-start rounded-2xl bg-white/90 border border-line px-4 py-2.5">
                <Lightbulb size={17} className="text-coral shrink-0 mt-0.5" />
                <p className="text-[12.5px] leading-snug text-ink">{d.tip}</p>
              </div>
              <div className="flex gap-2.5 items-start rounded-2xl bg-white/90 border border-line px-4 py-2.5">
                <BadgeInfo size={17} className="text-coral shrink-0 mt-0.5" />
                <p className="text-[12.5px] leading-snug text-ink">{d.credit}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <ToolPlayer tools={build3dTools} label="3D tools" />
        </Reveal>
      </div>
    </Section>
  );
}
