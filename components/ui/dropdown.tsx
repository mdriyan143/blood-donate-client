"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

export const Dropdown = Menu.Root;
export const DropdownTrigger = Menu.Trigger;

export function DropdownContent({ className, ...props }: React.ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content
        align="end"
        sideOffset={6}
        className={cn("z-50 min-w-48 rounded-xl border border-line bg-white p-1.5 text-ink shadow-lg", className)}
        {...props}
      />
    </Menu.Portal>
  );
}

export function DropdownItem({ className, ...props }: React.ComponentProps<typeof Menu.Item>) {
  return (
    <Menu.Item
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-45 data-highlighted:bg-saline [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export const DropdownSeparator = () => <Menu.Separator className="my-1 h-px bg-line" />;
