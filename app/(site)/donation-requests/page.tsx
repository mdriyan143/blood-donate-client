import type { Metadata } from "next";
import { PendingList } from "./PendingList";

export const metadata: Metadata = { title: "Donation requests" };

export default function DonationRequestsPage() {
  return <PendingList />;
}
