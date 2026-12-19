"use client";

import { Droplets, HandCoins, Users } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { formatTaka } from "@/lib/format";
import type { BloodGroup, DonationStatus } from "@/lib/constants";
import { ErrorState, Spinner } from "../states";
import { GroupChart, StatusChart } from "./BreakdownCharts";
import { TimelineChart } from "./TimelineChart";

export interface Overview {
  totalDonors: number;
  totalRequests: number;
  totalFunding: number;
  byStatus: Record<DonationStatus, number>;
  requestsByGroup: Partial<Record<BloodGroup, number>>;
}

export function StaffOverview() {
  const { data, error, reload } = useApi<Overview>("/stats/overview", { auth: true });
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Spinner label="Loading statistics" />;

  const cards = [
    { title: "Total users (donors)", value: data.totalDonors, Icon: Users, tone: "bg-vein-wash text-vein" },
    { title: "Total funding", value: formatTaka(data.totalFunding), Icon: HandCoins, tone: "bg-plasma-wash text-[#8a6410]" },
    { title: "Total blood donation requests", value: data.totalRequests, Icon: Droplets, tone: "bg-cell-wash text-cell" },
  ];

  return (
    <div className="grid gap-6">
      <ul className="grid auto-rows-fr gap-5 sm:grid-cols-3">
        {cards.map(({ title, value, Icon, tone }) => (
          <li key={title} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${tone}`}>
              <Icon className="size-7" />
            </span>
            <p>
              <span className="block font-display text-3xl font-extrabold">{value}</span>
              <span className="text-sm text-ink-soft">{title}</span>
            </p>
          </li>
        ))}
      </ul>
      <TimelineChart />
      <div className="grid gap-6 xl:grid-cols-2">
        <StatusChart counts={data.byStatus} />
        <GroupChart counts={data.requestsByGroup} />
      </div>
    </div>
  );
}
