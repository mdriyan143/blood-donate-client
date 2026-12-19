"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { RequestForm } from "@/components/dashboard/RequestForm";
import { PageHeading } from "@/components/PageHeading";
import { ErrorState, Spinner } from "@/components/states";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { DonationRequest } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";

export function EditRequest({ id }: { id: string }) {
  const router = useRouter();
  const { user } = useSession();
  const { data, error, reload } = useApi<DonationRequest>(`/requests/${encodeURIComponent(id)}`, { auth: true });

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Spinner label="Loading request" />;
  if (user!.role !== "admin" && data.requesterId !== user!.id) {
    return <ErrorState message="You can only edit your own donation requests." />;
  }

  return (
    <div className="max-w-3xl">
      <PageHeading title="Edit donation request">The donation status stays as it is.</PageHeading>
      <RequestForm
        initial={data}
        requester={{ name: data.requesterName, email: data.requesterEmail }}
        submitLabel="Update donation request"
        onSubmit={async (values) => {
          await api(`/requests/${data.id}`, { method: "PATCH", auth: true, body: values });
          toast.success("Request updated");
          router.back();
        }}
      />
    </div>
  );
}
