"use client";

import { Ban } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { RequestForm } from "@/components/dashboard/RequestForm";
import { PageHeading } from "@/components/PageHeading";
import { api } from "@/lib/api";
import { useSession } from "@/providers/SessionProvider";

export function CreateRequest() {
  const router = useRouter();
  const { user } = useSession();
  const blocked = user!.status === "blocked";
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());

  return (
    <div className="max-w-3xl">
      <PageHeading title="Create donation request">Give donors everything they need to reach the right bed.</PageHeading>
      {blocked && (
        <p role="alert" className="mb-5 flex items-center gap-3 rounded-xl bg-cell-wash p-4 font-semibold text-cell-deep">
          <Ban className="size-5 shrink-0" /> Your account is blocked, so you cannot create donation requests.
        </p>
      )}
      <RequestForm
        submitLabel="Request blood"
        minDate={today}
        disabled={blocked}
        onSubmit={async (values) => {
          await api("/requests", { method: "POST", auth: true, body: values });
          toast.success("Request created");
          router.push("/dashboard/my-donation-requests");
        }}
      />
    </div>
  );
}
