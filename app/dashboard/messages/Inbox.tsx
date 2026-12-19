"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Pagination } from "@/components/Pagination";
import { EmptyState, ErrorState, Spinner } from "@/components/states";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Page } from "@/lib/types";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export function Inbox() {
  const [page, setPage] = useState(1);
  const { data, error, reload } = useApi<Page<ContactMessage>>(`/contact?page=${page}&limit=10`, { auth: true });

  async function remove(id: string) {
    try {
      await api(`/contact/${id}`, { method: "DELETE", auth: true });
      toast.success("Message deleted");
    } catch (e) {
      toast.error(errorMessage(e));
    }
    reload();
  }

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Spinner label="Loading messages" />;
  if (data.total === 0) return <EmptyState title="No messages yet">New contact form messages appear here.</EmptyState>;

  return (
    <>
      <ul className="grid gap-4">
        {data.items.map((m) => (
          <li key={m.id} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="min-w-0">
                <span className="font-semibold">{m.name}</span>
                <a href={`mailto:${m.email}`} className="block truncate text-sm text-vein underline">
                  {m.email}
                </a>
                <span className="text-sm text-ink-soft">{formatDate(m.createdAt)}</span>
              </p>
              <Button variant="ghost" size="icon" aria-label={`Delete message from ${m.name}`} onClick={() => void remove(m.id)}>
                <Trash2 />
              </Button>
            </div>
            <p className="mt-3 leading-relaxed break-words whitespace-pre-line">{m.message}</p>
          </li>
        ))}
      </ul>
      <Pagination {...data} onChange={setPage} />
    </>
  );
}
