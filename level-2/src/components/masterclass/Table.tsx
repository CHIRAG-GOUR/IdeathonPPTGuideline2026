"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

/**
 * A clean data table, used to show students how to organise information
 * themselves (Problem Card, Tinkercad plan, parts list…), no AI needed.
 */
export default function DataTable({
  head,
  rows,
  align = [],
  widths,
  foot,
  dense = false,
}: {
  head: string[];
  rows: ReactNode[][];
  align?: ("left" | "right" | "center")[];
  widths?: string; // CSS grid-template-columns
  foot?: ReactNode[];
  dense?: boolean;
}) {
  const cols = widths ?? `repeat(${head.length}, minmax(0, 1fr))`;
  const a = (i: number) => (align[i] === "right" ? "text-right justify-end" : align[i] === "center" ? "text-center justify-center" : "text-left");
  const pad = dense ? "px-3 py-[5px]" : "px-3.5 py-2.5";

  return (
    <div className="rounded-2xl overflow-hidden border border-line bg-white/90">
      <div className="grid bg-[#e5e3ff]/80" style={{ gridTemplateColumns: cols }}>
        {head.map((h, i) => (
          <div key={h} className={`${pad} flex items-center font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft ${a(i)}`}>
            {h}
          </div>
        ))}
      </div>
      {rows.map((r, ri) => (
        <motion.div
          key={ri}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={{ delay: 0.15 + ri * 0.06 }}
          className={`grid border-t border-line ${ri % 2 ? "bg-[#f7f7ff]" : ""}`}
          style={{ gridTemplateColumns: cols }}
        >
          {r.map((cell, ci) => (
            <div key={ci} className={`${pad} flex items-center text-[13.5px] leading-snug text-ink ${ci === 0 ? "font-bold" : "font-medium"} ${a(ci)}`}>
              {cell}
            </div>
          ))}
        </motion.div>
      ))}
      {foot && (
        <div className="grid border-t-2 border-ink/10 bg-coral-soft/60" style={{ gridTemplateColumns: cols }}>
          {foot.map((cell, ci) => (
            <div key={ci} className={`${pad} flex items-center text-[13.5px] font-extrabold text-ink ${a(ci)}`}>
              {cell}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
