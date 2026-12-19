"use client";

import { BLOOD_GROUPS, STATUSES, type BloodGroup, type DonationStatus } from "@/lib/constants";
import { statusLabels } from "../ui/badge";
import { ChartCard } from "./ChartCard";

const statusColors: Record<DonationStatus, string> = { pending: "#d69e1f", inprogress: "#24598f", done: "#1c6b4a", canceled: "#9a8fa0" };

export function StatusChart({ counts, title = "Requests by status" }: { counts: Record<DonationStatus, number>; title?: string }) {
  return (
    <ChartCard title={title} unit="requests" data={STATUSES.map((s) => ({ label: statusLabels[s], value: counts[s], color: statusColors[s] }))} />
  );
}

export function GroupChart({ counts }: { counts: Partial<Record<BloodGroup, number>> }) {
  return (
    <ChartCard title="Requests by blood group" unit="requests" data={BLOOD_GROUPS.map((g) => ({ label: g, value: counts[g] ?? 0, color: "#a50f30" }))} />
  );
}
