"use client";

import { HandCoins } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PageHeading } from "@/components/PageHeading";
import { Pagination } from "@/components/Pagination";
import { EmptyState, ErrorState, Spinner } from "@/components/states";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/field";
import { Table, Td, Th } from "@/components/ui/table";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import { formatDate, formatTaka } from "@/lib/format";
import type { Fund, Page } from "@/lib/types";

const presets = [200, 500, 1000, 5000];

export function FundingBoard({ sessionId, canceled }: { sessionId?: string; canceled: boolean }) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [saving, setSaving] = useState(false);
  const { data, error, reload } = useApi<Page<Fund> & { totalAmount: number }>(`/funds?page=${page}&limit=10`, { auth: true });

  // Back from Stripe: ask the server to verify the payment with Stripe itself.
  useEffect(() => {
    if (canceled) {
      toast.info("Payment canceled. You were not charged.", { id: "fund" });
      router.replace("/funding");
      return;
    }
    if (!sessionId) return;
    api<{ amount: number }>("/funds/confirm", { method: "POST", auth: true, body: { sessionId } })
      .then(({ amount }) => toast.success(`Thank you for giving ${formatTaka(amount)}.`, { id: "fund" }))
      .catch((e) => toast.error(errorMessage(e), { id: "fund" }))
      .finally(() => {
        reload();
        router.replace("/funding");
      });
  }, [sessionId, canceled, reload, router]);

  async function pay(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const { url } = await api<{ url: string }>("/funds/checkout", { method: "POST", auth: true, body: { amount: Number(amount) } });
      window.location.assign(url);
    } catch (e) {
      toast.error(errorMessage(e));
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeading
        title="Funding"
        action={
          <Button size="lg" onClick={() => setOpen(true)}>
            <HandCoins /> Give fund
          </Button>
        }
      >
        {data ? `${formatTaka(data.totalAmount)} given so far to keep the donor network running.` : "Funds keep the donor network running."}
      </PageHeading>

      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data ? (
        <Spinner label="Loading funds" />
      ) : data.items.length === 0 ? (
        <EmptyState title="No funds yet">Yours can be the first.</EmptyState>
      ) : (
        <>
          <Table>
            <thead>
              <tr>
                <Th>Name</Th>
                <Th>Amount</Th>
                <Th>Funding date</Th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((fund) => (
                <tr key={fund.id}>
                  <Td className="font-semibold">{fund.userName}</Td>
                  <Td>{formatTaka(fund.amount)}</Td>
                  <Td className="whitespace-nowrap">{formatDate(fund.createdAt)}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
          <Pagination {...data} onChange={setPage} />
        </>
      )}

      <Dialog open={open} onOpenChange={setOpen} title="Give a fund" description="You will pay on Stripe's secure checkout page.">
        <form onSubmit={pay} className="grid gap-4">
          <div className="grid grid-cols-4 gap-2">
            {presets.map((p) => (
              <Button key={p} size="sm" variant={amount === String(p) ? "primary" : "outline"} onClick={() => setAmount(String(p))}>
                {formatTaka(p)}
              </Button>
            ))}
          </div>
          <Input label="Amount in taka" type="number" min={100} max={500000} step={1} required value={amount} onChange={(e) => setAmount(e.target.value)} />
          <Button type="submit" disabled={saving}>
            {saving ? "Opening Stripe…" : "Continue to payment"}
          </Button>
        </form>
      </Dialog>
    </>
  );
}
