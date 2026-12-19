"use client";

import { useState } from "react";
import { PageHeading } from "@/components/PageHeading";
import { Pagination } from "@/components/Pagination";
import { RequestCard } from "@/components/RequestCard";
import { EmptyState, ErrorState, Spinner } from "@/components/states";
import { Select } from "@/components/ui/field";
import { useApi } from "@/hooks/useApi";
import { BLOOD_GROUPS, districts } from "@/lib/constants";
import type { Page, PublicRequest } from "@/lib/types";

export function PendingList() {
  const [filters, setFilters] = useState({ bloodGroup: "", district: "", page: 1 });
  const query = new URLSearchParams({ page: String(filters.page), limit: "9" });
  if (filters.bloodGroup) query.set("bloodGroup", filters.bloodGroup);
  if (filters.district) query.set("district", filters.district);
  const { data, error, loading, reload } = useApi<Page<PublicRequest>>(`/requests/pending?${query}`);

  return (
    <div className="shell py-12">
      <PageHeading title="Donation requests">Every request here is still waiting for a donor. Open one to see the details and respond.</PageHeading>
      <div className="mb-6 grid gap-4 sm:max-w-lg sm:grid-cols-2">
        <Select label="Blood group" value={filters.bloodGroup} onChange={(e) => setFilters({ ...filters, bloodGroup: e.target.value, page: 1 })}>
          <option value="">All groups</option>
          {BLOOD_GROUPS.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </Select>
        <Select label="District" value={filters.district} onChange={(e) => setFilters({ ...filters, district: e.target.value, page: 1 })}>
          <option value="">All districts</option>
          {districts.map((d) => (
            <option key={d.name}>{d.name}</option>
          ))}
        </Select>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data ? (
        <Spinner label="Loading requests" />
      ) : data.items.length === 0 ? (
        <EmptyState title="No pending requests">Try another blood group or district.</EmptyState>
      ) : (
        <div aria-busy={loading} className={loading ? "opacity-60" : undefined}>
          <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((r) => (
              <RequestCard key={r.id} request={r} />
            ))}
          </div>
          <Pagination {...data} onChange={(page) => setFilters({ ...filters, page })} />
        </div>
      )}
    </div>
  );
}
