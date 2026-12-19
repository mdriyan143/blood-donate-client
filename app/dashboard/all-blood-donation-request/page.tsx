import type { Metadata } from "next";
import { RequestList } from "@/components/dashboard/RequestList";
import { PageHeading } from "@/components/PageHeading";
import { RequireAuth } from "@/components/RequireAuth";

export const metadata: Metadata = { title: "All donation requests" };

export default function AllRequestsPage() {
  return (
    <RequireAuth roles={["admin", "volunteer"]}>
      <PageHeading title="All donation requests">Requests from every user on the platform.</PageHeading>
      <RequestList endpoint="/requests" emptyHint="Requests appear here as users create them." />
    </RequireAuth>
  );
}
