import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { RequireAuth } from "@/components/RequireAuth";
import { UserTable } from "./UserTable";

export const metadata: Metadata = { title: "All users" };

export default function AllUsersPage() {
  return (
    <RequireAuth roles={["admin"]}>
      <PageHeading title="All users">Block accounts and assign roles.</PageHeading>
      <UserTable />
    </RequireAuth>
  );
}
