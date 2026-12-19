import { cn } from "@/lib/utils";

/** The blood group, set like the lettering on a transfusion bag. */
export function BloodTag({ group, size = "md" }: { group: string; size?: "sm" | "md" | "lg" }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg bg-cell font-display font-extrabold text-white",
        size === "sm" && "h-7 min-w-10 px-1.5 text-sm",
        size === "md" && "h-11 min-w-14 px-2 text-xl",
        size === "lg" && "h-20 min-w-24 px-3 text-4xl",
      )}
    >
      {group}
    </span>
  );
}
