import type { Metadata } from "next";
import { RequireAuth } from "@/components/RequireAuth";
import { FundingBoard } from "./FundingBoard";

export const metadata: Metadata = { title: "Funding" };

interface Props {
  searchParams: Promise<{ session_id?: string; canceled?: string }>;
}

export default async function FundingPage({ searchParams }: Props) {
  const { session_id, canceled } = await searchParams;
  return (
    <div className="shell py-12">
      <RequireAuth>
        <FundingBoard sessionId={session_id} canceled={Boolean(canceled)} />
      </RequireAuth>
    </div>
  );
}
