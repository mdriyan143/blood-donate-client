"use client";

import { Check, Eye, Pencil, Trash2, XCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";
import { BloodTag } from "../BloodTag";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Dialog } from "../ui/dialog";
import { Table, Td, Th } from "../ui/table";

/**
 * Shared by the dashboard home, "my requests" and "all requests". Owners and
 * admins can edit and delete; volunteers only change the status.
 */
export function RequestTable({ requests, onChanged }: { requests: DonationRequest[]; onChanged: () => void }) {
  const { user } = useSession();
  const [deleting, setDeleting] = useState<DonationRequest | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<unknown>, success: string) {
    setBusy(true);
    try {
      await action();
      toast.success(success);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
      setDeleting(null);
      onChanged();
    }
  }

  const close = (request: DonationRequest, status: "done" | "canceled") =>
    run(
      () => api(`/requests/${request.id}/status`, { method: "PATCH", auth: true, body: { status } }),
      status === "done" ? "Marked as done" : "Request canceled",
    );

  return (
    <>
      <Table className="min-w-[46rem] [&_td]:px-3 [&_th]:px-3">
        <thead>
          <tr>
            <Th>Recipient</Th>
            <Th>Location</Th>
            <Th>Date / time</Th>
            <Th>Group</Th>
            <Th>Status</Th>
            <Th>Donor</Th>
            <Th className="text-right">Actions</Th>
          </tr>
        </thead>
        <tbody>
          {requests.map((r) => {
            const manages = user?.role === "admin" || r.requesterId === user?.id;
            return (
              <tr key={r.id}>
                <Td className="font-semibold">{r.recipientName}</Td>
                <Td>
                  {r.upazila}, {r.district}
                </Td>
                <Td className="whitespace-nowrap">
                  {formatDate(r.donationDate)}
                  <span className="block text-ink-soft">{formatTime(r.donationTime)}</span>
                </Td>
                <Td>
                  <BloodTag group={r.bloodGroup} size="sm" />
                </Td>
                <Td>
                  <Badge tone={r.status} />
                  {r.status === "inprogress" && (
                    <span className="mt-2 flex flex-col items-start gap-1.5">
                      <Button size="sm" disabled={busy} onClick={() => void close(r, "done")} className="h-8 bg-leaf hover:bg-leaf/85">
                        <Check /> Done
                      </Button>
                      <Button size="sm" variant="outline" disabled={busy} onClick={() => void close(r, "canceled")} className="h-8">
                        <XCircle /> Cancel
                      </Button>
                    </span>
                  )}
                </Td>
                <Td>
                  {r.status === "inprogress" && r.donor ? (
                    <>
                      <span className="block font-medium">{r.donor.name}</span>
                      <span className="block max-w-44 break-all text-ink-soft">{r.donor.email}</span>
                    </>
                  ) : (
                    <span className="text-ink-soft">{r.status === "pending" ? "None yet" : "-"}</span>
                  )}
                </Td>
                <Td className="text-right">
                  <span className="inline-flex gap-0.5">
                    <Button asChild variant="ghost" size="icon" className="size-9">
                      <Link href={`/donation-requests/${r.id}`} aria-label={`View request for ${r.recipientName}`} title="View">
                        <Eye />
                      </Link>
                    </Button>
                    {manages && (
                      <>
                        <Button asChild variant="ghost" size="icon" className="size-9">
                          <Link href={`/dashboard/edit-donation-request/${r.id}`} aria-label={`Edit request for ${r.recipientName}`} title="Edit">
                            <Pencil />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-9 text-cell"
                          aria-label={`Delete request for ${r.recipientName}`}
                          title="Delete"
                          onClick={() => setDeleting(r)}
                        >
                          <Trash2 />
                        </Button>
                      </>
                    )}
                  </span>
                </Td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      <Dialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Delete this request?"
        description={`The request for ${deleting?.recipientName} will be removed permanently.`}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleting(null)}>
            Keep it
          </Button>
          <Button
            disabled={busy}
            onClick={() => void run(() => api(`/requests/${deleting!.id}`, { method: "DELETE", auth: true }), "Request deleted")}
          >
            Delete
          </Button>
        </div>
      </Dialog>
    </>
  );
}
