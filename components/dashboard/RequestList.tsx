"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";
import { STATUSES } from "@/lib/constants";
import type { DonationRequest, Page } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Pagination } from "../Pagination";
import { EmptyState, ErrorState, Spinner } from "../states";
import { statusLabels } from "../ui/badge";
import { RequestTable } from "./RequestTable";

/** Filterable, paginated request list for either the user's own or all requests. */
export function RequestList({ endpoint, emptyHint }: { endpoint: "/requests/mine" | "/requests"; emptyHint: React.ReactNode }) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const query = new URLSearchParams({ page: String(page), limit: "10" });
  if (status) query.set("status", status);
  const { data, error, loading, reload } = useApi<Page<DonationRequest>>(`${endpoint}?${query}`, { auth: true });

  // Deleting the last row of a page would otherwise leave an empty page.
  if (data && data.items.length === 0 && page > data.totalPages) setPage(data.totalPages);

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {["", ...STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={status === s}
            onClick={() => {
              setStatus(s);
              setPage(1);
            }}
            className={cn(
              "h-9 cursor-pointer rounded-full border px-4 text-sm font-semibold",
              status === s ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/40",
            )}
          >
            {s ? statusLabels[s as (typeof STATUSES)[number]] : "All"}
          </button>
        ))}
      </div>
      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data ? (
        <Spinner label="Loading requests" />
      ) : data.items.length === 0 ? (
        <EmptyState title={status ? "No requests with this status" : "No donation requests yet"}>{!status && emptyHint}</EmptyState>
      ) : (
        <div aria-busy={loading} className={loading ? "opacity-60" : undefined}>
          <RequestTable requests={data.items} onChanged={reload} />
          <Pagination {...data} onChange={setPage} />
        </div>
      )}
    </>
  );
}
