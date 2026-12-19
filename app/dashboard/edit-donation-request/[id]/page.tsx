import type { Metadata } from "next";
import { EditRequest } from "./EditRequest";

export const metadata: Metadata = { title: "Edit donation request" };

export default async function EditRequestPage({ params }: { params: Promise<{ id: string }> }) {
  return <EditRequest id={(await params).id} />;
}
