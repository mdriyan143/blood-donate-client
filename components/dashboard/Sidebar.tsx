"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Droplets, HandCoins, House, Inbox, ListChecks, LogOut, Menu, PlusCircle, UserRound, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useSession } from "@/providers/SessionProvider";
import { Logo } from "../Logo";

const items: { href: string; label: string; Icon: typeof House; roles?: Role[] }[] = [
  { href: "/dashboard", label: "Home", Icon: House },
  { href: "/dashboard/profile", label: "Profile", Icon: UserRound },
  { href: "/dashboard/my-donation-requests", label: "My donation requests", Icon: ListChecks },
  { href: "/dashboard/create-donation-request", label: "Create request", Icon: PlusCircle },
  { href: "/dashboard/all-blood-donation-request", label: "All donation requests", Icon: Droplets, roles: ["admin", "volunteer"] },
  { href: "/dashboard/all-users", label: "All users", Icon: Users, roles: ["admin"] },
  { href: "/dashboard/messages", label: "Messages", Icon: Inbox, roles: ["admin"] },
  { href: "/funding", label: "Funding", Icon: HandCoins },
];

function Contents({ onNavigate }: { onNavigate?: () => void }) {
  const { user, signOut } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const link = "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-semibold";

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-5">
      <Logo light />
      <nav aria-label="Dashboard" className="grid gap-1">
        {items
          .filter((item) => !item.roles || (user && item.roles.includes(user.role)))
          .map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(link, pathname === href ? "bg-white text-ink" : "text-white/75 hover:bg-white/10 hover:text-white")}
            >
              <Icon className="size-[18px]" /> {label}
            </Link>
          ))}
      </nav>
      {user && (
        <div className="mt-auto border-t border-white/15 pt-4">
          <Link href="/dashboard/profile" onClick={onNavigate} className="flex items-center gap-3">
            <img src={user.image} alt="" className="size-10 rounded-full object-cover" />
            <span className="min-w-0">
              <span className="block truncate font-semibold text-white">{user.name}</span>
              <span className="block text-sm text-white/60 capitalize">{user.role}</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={async () => {
              await signOut();
              router.push("/");
            }}
            className={cn(link, "mt-3 w-full cursor-pointer text-white/75 hover:bg-white/10 hover:text-white")}
          >
            <LogOut className="size-[18px]" /> Log out
          </button>
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-66 shrink-0 bg-ink lg:block">
        <Contents />
      </aside>
      {/* Small screens: the same sidebar slides in from a floating button. */}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger className="fixed bottom-4 left-4 z-40 flex h-14 cursor-pointer items-center gap-2 rounded-full bg-cell px-5 font-semibold text-white shadow-xl lg:hidden">
          <Menu className="size-5" /> Menu
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/55" />
          <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-ink">
            <Dialog.Title className="sr-only">Dashboard menu</Dialog.Title>
            <Dialog.Close aria-label="Close menu" className="absolute top-6 right-4 cursor-pointer text-white">
              <X />
            </Dialog.Close>
            <Contents onNavigate={() => setOpen(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
