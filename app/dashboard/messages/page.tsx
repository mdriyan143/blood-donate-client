import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { RequireAuth } from "@/components/RequireAuth";
import { Inbox } from "./Inbox";

export const metadata: Metadata = { title: "Messages" };

export default function MessagesPage() {
  return (
    <RequireAuth roles={["admin"]}>
      <div className="max-w-3xl">
        <PageHeading title="Messages">Sent from the contact form on the home page.</PageHeading>
        <Inbox />
      </div>
    </RequireAuth>
  );
}
