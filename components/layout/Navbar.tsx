"use client";

import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/providers/SessionProvider";
import { cn } from "@/lib/utils";
import { Logo } from "../Logo";
import { Button } from "../ui/button";
import { Dropdown, DropdownContent, DropdownItem, DropdownSeparator, DropdownTrigger } from "../ui/dropdown";

export function Navbar() {
  const { user, loading, signOut } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/donation-requests", label: "Donation requests" },
    { href: "/search", label: "Search donors" },
    ...(user ? [{ href: "/funding", label: "Funding" }] : []),
  ];

  async function logout() {
    await signOut();
    toast.success("Signed out");
    router.push("/");
  }

  const navLink = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={pathname === href ? "page" : undefined}
      className={cn("rounded-lg px-3 py-2 text-[15px] font-semibold", pathname === href ? "bg-cell-wash text-cell" : "hover:bg-ink/5")}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="shell flex h-18 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => navLink(l.href, l.label))}
        </nav>
        <div className="flex items-center gap-2">
          {loading ? (
            <span className="size-10 animate-pulse rounded-full bg-line" />
          ) : user ? (
            <Dropdown>
              <DropdownTrigger className="cursor-pointer rounded-full" aria-label="Account menu">
                <img src={user.image} alt="" className="size-10 rounded-full border-2 border-cell object-cover" />
              </DropdownTrigger>
              <DropdownContent>
                <p className="px-3 py-1.5 text-sm font-bold">{user.name}</p>
                <DropdownSeparator />
                <DropdownItem asChild>
                  <Link href="/dashboard">
                    <LayoutDashboard /> Dashboard
                  </Link>
                </DropdownItem>
                <DropdownItem onSelect={() => void logout()}>
                  <LogOut /> Log out
                </DropdownItem>
              </DropdownContent>
            </Dropdown>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link href="/register">Join as a donor</Link>
              </Button>
            </>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="shell grid gap-1 pb-4 md:hidden">
          {links.map((l) => navLink(l.href, l.label))}
        </nav>
      )}
    </header>
  );
}
