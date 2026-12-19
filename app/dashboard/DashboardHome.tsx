"use client";

import Link from "next/link";
import { StatusChart } from "@/components/dashboard/BreakdownCharts";
import { RequestTable } from "@/components/dashboard/RequestTable";
import { StaffOverview } from "@/components/dashboard/StaffOverview";
import { ErrorState, Spinner } from "@/components/states";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import type { DonationStatus } from "@/lib/constants";
import type { DonationRequest, Page, User } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";

function Welcome({ user }: { user: User }) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-cell p-6 text-white sm:p-8">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Welcome, {user.name}</h1>
        <p className="mt-2 text-white/80">
          {user.upazila}, {user.district}. Your blood group is {user.bloodGroup}.
        </p>
      </div>
      <Button asChild variant="plasma">
        <Link href="/dashboard/create-donation-request">Create request</Link>
      </Button>
    </header>
  );
}

function MyStatusChart({ version }: { version: string }) {
  // The query string only changes when a status does, which refetches the chart.
  const { data } = useApi<Record<DonationStatus, number>>(`/stats/mine?v=${encodeURIComponent(version)}`, { auth: true });
  return data ? (
    <div className="mt-8 max-w-2xl">
      <StatusChart counts={data} title="Your requests by status" />
    </div>
  ) : null;
}

/** A donor's three latest requests. Hidden entirely until they have one. */
function RecentRequests() {
  const { data, error, reload } = useApi<Page<DonationRequest>>("/requests/mine?limit=3", { auth: true });

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Spinner label="Loading your requests" />;
  if (data.items.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-2xl">Your recent donation requests</h2>
      <RequestTable requests={data.items} onChanged={reload} />
      <Button asChild variant="outline" className="mt-5">
        <Link href="/dashboard/my-donation-requests">View my all request</Link>
      </Button>
      <MyStatusChart version={data.items.map((r) => r.status).join()} />
    </section>
  );
}

export function DashboardHome() {
  const { user } = useSession();
  return (
    <>
      <Welcome user={user!} />
      {user!.role === "donor" ? <RecentRequests /> : <StaffOverview />}
    </>
  );
}
