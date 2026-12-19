"use client";

import { HeartHandshake } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { BloodTag } from "@/components/BloodTag";
import { ErrorState, Spinner } from "@/components/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/field";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";

export function RequestDetails({ id }: { id: string }) {
  const { user } = useSession();
  const { data: request, error, reload } = useApi<DonationRequest>(`/requests/${encodeURIComponent(id)}`, { auth: true });
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!request || !user) return <Spinner label="Loading request" />;

  const own = request.requesterId === user.id;
  const blocked = user.status === "blocked";

  async function confirm(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      await api(`/requests/${request!.id}/donate`, { method: "PATCH", auth: true });
      toast.success("Thank you. The requester can now see your name and email.");
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setSaving(false);
      setOpen(false);
      reload();
    }
  }

  const rows: [string, string][] = [
    ["Recipient name", request.recipientName],
    ["Recipient district", request.district],
    ["Recipient upazila", request.upazila],
    ["Hospital", request.hospitalName],
    ["Full address", request.fullAddress],
    ["Donation date", formatDate(request.donationDate)],
    ["Donation time", formatTime(request.donationTime)],
    ["Requester name", request.requesterName],
    ["Requester email", request.requesterEmail],
    ...(request.donor ? ([["Donor", `${request.donor.name} (${request.donor.email})`]] as [string, string][]) : []),
  ];

  return (
    <article className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line bg-white">
      <header className="flex flex-wrap items-center gap-5 bg-cell-wash p-6 sm:p-8">
        <BloodTag group={request.bloodGroup} size="lg" />
        <div className="min-w-0 flex-1">
          <h1 className="section-title">Blood for {request.recipientName}</h1>
          <Badge tone={request.status} className="mt-2" />
        </div>
      </header>
      <div className="p-6 sm:p-8">
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-ink-soft">{label}</dt>
              <dd className="mt-0.5 font-semibold break-words">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 rounded-xl bg-saline p-5">
          <h2 className="text-lg">Request message</h2>
          <p className="mt-1.5 leading-relaxed whitespace-pre-line">{request.message}</p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {request.status === "pending" && !own && (
            <Button size="lg" disabled={blocked} onClick={() => setOpen(true)}>
              <HeartHandshake /> Donate
            </Button>
          )}
          <Button asChild variant="outline" size="lg">
            <Link href="/donation-requests">Back to requests</Link>
          </Button>
          <p className="text-sm text-ink-soft">
            {own
              ? "This is your own request."
              : blocked
                ? "Your account is blocked, so you cannot respond."
                : request.status !== "pending" && "This request is no longer waiting for a donor."}
          </p>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen} title="Confirm your donation" description={`You are agreeing to donate ${request.bloodGroup} blood at ${request.hospitalName}.`}>
        <form onSubmit={confirm} className="grid gap-4">
          <Input label="Donor name" value={user.name} readOnly />
          <Input label="Donor email" value={user.email} readOnly />
          <Button type="submit" disabled={saving}>
            {saving ? "Confirming…" : "Confirm donation"}
          </Button>
        </form>
      </Dialog>
    </article>
  );
}
