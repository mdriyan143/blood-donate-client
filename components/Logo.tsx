import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)}>
      {/* A drop crossed by a bridge: "Raktosetu" means blood bridge. */}
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill={light ? "#fff" : "#a50f30"} />
        <path d="M16 5c4 5.2 7 8.9 7 13a7 7 0 0 1-14 0c0-4.1 3-7.8 7-13z" fill={light ? "#a50f30" : "#fff"} />
        <path d="M11 19c2.5-3 7.5-3 10 0" stroke={light ? "#fff" : "#a50f30"} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
      <span className={cn("font-display text-[22px] font-bold tracking-tight", light ? "text-white" : "text-ink")}>Raktosetu</span>
    </Link>
  );
}
