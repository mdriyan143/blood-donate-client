import type { Metadata } from "next";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { RequireAuth } from "@/components/RequireAuth";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1 px-4 pt-8 pb-28 sm:px-8">
        <RequireAuth>{children}</RequireAuth>
      </main>
    </div>
  );
}
