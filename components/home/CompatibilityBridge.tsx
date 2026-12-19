"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { donorsFor, recipientsOf } from "@/lib/compatibility";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/constants";
import { cn } from "@/lib/utils";

const WIDTH = 360;
const HEIGHT = 312;
const rowY = (i: number) => 20 + i * 39;
const bridge = (x1: number, y1: number, x2: number, y2: number) =>
  `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;

/** An interactive map of who can give red cells to whom. */
export function CompatibilityBridge() {
  const [group, setGroup] = useState<BloodGroup>("O+");
  const { data } = useApi<{ donorsByGroup: Partial<Record<BloodGroup, number>> }>("/stats/public");
  const donors = donorsFor(group);
  const recipients = recipientsOf(group);
  const registered = data?.donorsByGroup[group] ?? 0;

  const column = (x: number, active: BloodGroup[], tone: string) =>
    BLOOD_GROUPS.map((g, i) => {
      const on = active.includes(g);
      return (
        <g key={g}>
          <rect x={x} y={rowY(i) - 14} width="54" height="28" rx="7" fill={on ? tone : "#fff"} stroke={on ? tone : "#dbe1e4"} />
          <text x={x + 27} y={rowY(i) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={on ? "#fff" : "#9a8fa0"}>
            {g}
          </text>
        </g>
      );
    });

  return (
    <section aria-label="Blood group compatibility" className="rounded-3xl bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(37,18,44,0.6)] sm:p-6">
      <h2 className="text-xl">Pick your blood group</h2>
      <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Blood group">
        {BLOOD_GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={g === group}
            onClick={() => setGroup(g)}
            className={cn(
              "h-10 cursor-pointer rounded-[10px] border font-display text-base font-bold transition-colors",
              g === group ? "border-cell bg-cell text-white" : "border-line hover:border-cell",
            )}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-between text-sm font-semibold">
        <span className="text-vein">You can receive from</span>
        <span className="text-cell">You can give to</span>
      </div>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mt-2 w-full" aria-hidden="true">
        {BLOOD_GROUPS.map((g, i) => (
          <g key={`${group}-${g}`} fill="none" strokeWidth="2">
            {donors.includes(g) && (
              <motion.path
                d={bridge(58, rowY(i), 144, HEIGHT / 2)}
                stroke="#24598f"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
              />
            )}
            {recipients.includes(g) && <path d={bridge(216, HEIGHT / 2, 302, rowY(i))} stroke="#a50f30" className="flow-line" />}
          </g>
        ))}
        {column(4, donors, "#24598f")}
        {column(302, recipients, "#a50f30")}
        <circle cx={WIDTH / 2} cy={HEIGHT / 2} r="38" fill="#25122c" />
        <text x={WIDTH / 2} y={HEIGHT / 2 + 9} textAnchor="middle" fontSize="27" fontWeight="800" fill="#fff">
          {group}
        </text>
      </svg>

      <p className="sr-only" aria-live="polite">
        {group} can receive red cells from {donors.join(", ")} and can give to {recipients.join(", ")}.
      </p>
      <p className="mt-4 rounded-xl bg-saline px-4 py-3 text-sm">
        {registered > 0 ? (
          <>
            <strong>{registered}</strong> registered {registered === 1 ? "donor shares" : "donors share"} the group {group}.
          </>
        ) : (
          <>Be the first registered {group} donor.</>
        )}
      </p>
    </section>
  );
}
