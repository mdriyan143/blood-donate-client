import type { Metadata } from "next";
import Link from "next/link";
import { RequestList } from "@/components/dashboard/RequestList";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = { title: "My donation requests" };

export default function MyRequestsPage() {
  return (
    <>
      <PageHeading title="My donation requests">Everything you have asked for, newest first.</PageHeading>
      <RequestList
        endpoint="/requests/mine"
        emptyHint={
          <Link href="/dashboard/create-donation-request" className="font-semibold text-cell underline">
            Create your first request
          </Link>
        }
      />
    </>
  );
}
