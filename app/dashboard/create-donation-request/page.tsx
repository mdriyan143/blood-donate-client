import type { Metadata } from "next";
import { CreateRequest } from "./CreateRequest";

export const metadata: Metadata = { title: "Create donation request" };

export default function CreateRequestPage() {
  return <CreateRequest />;
}
