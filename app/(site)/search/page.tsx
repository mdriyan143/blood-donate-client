import type { Metadata } from "next";
import { DonorSearch } from "./DonorSearch";

export const metadata: Metadata = { title: "Search donors" };

export default function SearchPage() {
  return <DonorSearch />;
}
