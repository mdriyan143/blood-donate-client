import type { DonationStatus } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const statusLabels: Record<DonationStatus, string> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
};

const tones = {
  pending: "bg-plasma-wash text-[#6f4e00]",
  inprogress: "bg-vein-wash text-vein",
  done: "bg-leaf-wash text-leaf",
  canceled: "bg-ink/8 text-ink-soft",
  active: "bg-leaf-wash text-leaf",
  blocked: "bg-cell-wash text-cell",
  donor: "bg-ink/8 text-ink",
  volunteer: "bg-vein-wash text-vein",
  admin: "bg-ink text-white",
};

export function Badge({ tone, children, className }: { tone: keyof typeof tones; children?: React.ReactNode; className?: string }) {
  const label = tone in statusLabels ? statusLabels[tone as DonationStatus] : tone.charAt(0).toUpperCase() + tone.slice(1);
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", tones[tone], className)}>
      {children ?? label}
    </span>
  );
}
