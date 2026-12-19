import type { Metadata } from "next";
import { RequireAuth } from "@/components/RequireAuth";
import { RequestDetails } from "./RequestDetails";

export const metadata: Metadata = { title: "Request details" };

export default async function RequestDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="shell py-12">
      <RequireAuth>
        <RequestDetails id={id} />
      </RequireAuth>
    </div>
  );
}
