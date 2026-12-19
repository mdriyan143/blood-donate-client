"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { cn } from "@/lib/utils";
import { ErrorState, Spinner } from "../states";
import { ChartCard } from "./ChartCard";

const ranges = [
  { id: "daily", label: "Daily", format: { day: "numeric", month: "short" } },
  { id: "weekly", label: "Weekly", format: { day: "numeric", month: "short" } },
  { id: "monthly", label: "Monthly", format: { month: "short", year: "2-digit" } },
] as const;

export function TimelineChart() {
  const [range, setRange] = useState<(typeof ranges)[number]["id"]>("daily");
  const { data, error, loading, reload } = useApi<{ start: string; count: number }[]>(`/stats/timeline?range=${range}`, { auth: true });
  const format = new Intl.DateTimeFormat("en-GB", { ...ranges.find((r) => r.id === range)!.format, timeZone: "UTC" });

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Spinner label="Loading chart" />;

  return (
    <div className={loading ? "opacity-60" : undefined}>
      <ChartCard
        title="Donation requests over time"
        unit="requests"
        data={data.map((d) => ({ label: format.format(new Date(d.start)), value: d.count, color: "#a50f30" }))}
        action={
          <div role="group" aria-label="Time range" className="flex rounded-full border border-line p-1">
            {ranges.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={range === r.id}
                onClick={() => setRange(r.id)}
                className={cn("h-8 cursor-pointer rounded-full px-3.5 text-sm font-semibold", range === r.id && "bg-ink text-white")}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />
    </div>
  );
}
