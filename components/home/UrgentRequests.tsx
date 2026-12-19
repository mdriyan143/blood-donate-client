"use client";

import Link from "next/link";
import { useApi } from "@/hooks/useApi";
import type { Page, PublicRequest } from "@/lib/types";
import { RequestCard } from "../RequestCard";
import { EmptyState, ErrorState, Spinner } from "../states";
import { Button } from "../ui/button";

export function UrgentRequests() {
  const { data, error, reload } = useApi<Page<PublicRequest>>("/requests/pending?limit=3");

  return (
    <section className="shell py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="section-title">Waiting for a donor</h2>
          <p className="mt-2 text-ink-soft">The requests with the nearest donation dates.</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/donation-requests">See all requests</Link>
        </Button>
      </div>
      <div className="mt-8">
        {error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : !data ? (
          <Spinner label="Loading requests" />
        ) : data.items.length === 0 ? (
          <EmptyState title="No one is waiting right now">New requests appear here as soon as they are posted.</EmptyState>
        ) : (
          <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((r) => (
              <RequestCard key={r.id} request={r} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
