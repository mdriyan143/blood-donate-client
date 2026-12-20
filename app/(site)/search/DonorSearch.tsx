"use client";

import { Download, MapPin, Search } from "lucide-react";
import { useRef, useState } from "react";
import { BloodTag } from "@/components/BloodTag";
import { BloodGroupField, LocationFields } from "@/components/forms/LocationFields";
import { PageHeading } from "@/components/PageHeading";
import { EmptyState, ErrorState, Spinner } from "@/components/states";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { errorMessage } from "@/lib/api";
import { downloadTablePdf } from "@/lib/pdf";
import type { Donor } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";
import { toast } from "sonner";

const empty = { bloodGroup: "", district: "", upazila: "" };

export function DonorSearch() {
  const { user } = useSession();
  const [form, setForm] = useState(empty);
  const [submitted, setSubmitted] = useState<typeof empty | null>(null);
  // No donor data is requested until the form is submitted.
  const path = submitted ? `/donors/search?${new URLSearchParams(submitted)}` : null;
  const { data, error, loading, reload } = useApi<Donor[]>(path);

  const tableRef = useRef<HTMLTableElement>(null);

  async function download() {
    if (!tableRef.current || !submitted) return;
    const { bloodGroup, district, upazila } = submitted;
    try {
      await downloadTablePdf(
        tableRef.current,
        "LifePulse donor list",
        `${bloodGroup} donors in ${upazila}, ${district}`,
        `donors-${bloodGroup.replace("+", "pos").replace("-", "neg")}-${upazila}.pdf`,
      );
    } catch (e) {
      toast.error(errorMessage(e));
    }
  }

  return (
    <div className="shell py-12">
      <PageHeading title="Search donors">Choose a blood group and location to see registered donors there.</PageHeading>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(form);
          reload();
        }}
        className="grid items-end gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
      >
        <BloodGroupField required value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} />
        <LocationFields
          district={form.district}
          districtProps={{ required: true, value: form.district, onChange: (e) => setForm({ ...form, district: e.target.value, upazila: "" }) }}
          upazilaProps={{ required: true, value: form.upazila, onChange: (e) => setForm({ ...form, upazila: e.target.value }) }}
        />
        <Button type="submit">
          <Search /> Search
        </Button>
      </form>

      <div className="mt-8" aria-live="polite">
        {!submitted ? null : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : loading || !data ? (
          <Spinner label="Searching donors" />
        ) : data.length === 0 ? (
          <EmptyState title="No donors found">
            No {submitted.bloodGroup} donor is registered in {submitted.upazila} yet. Try a nearby upazila or post a donation request.
          </EmptyState>
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl">
                {data.length} {data.length === 1 ? "donor" : "donors"} found
              </h2>
              <Button variant="outline" onClick={() => void download()}>
                <Download /> Download PDF
              </Button>
            </div>
            {/* The printable version of the results, read by the PDF generator. */}
            <table ref={tableRef} className="hidden">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Blood group</th>
                  <th>Upazila</th>
                  <th>District</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {data.map((d) => (
                  <tr key={d.id}>
                    <td>{d.name}</td>
                    <td>{d.bloodGroup}</td>
                    <td>{d.upazila}</td>
                    <td>{d.district}</td>
                    <td>{d.email.replace(/•/g, "*")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!user && <p className="mb-4 text-sm text-ink-soft">Log in to see full email addresses.</p>}
            <ul className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((donor) => (
                <li key={donor.id} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
                  <img src={donor.image} alt="" className="size-16 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-lg">{donor.name}</h3>
                    <p className="flex items-center gap-1.5 text-sm text-ink-soft">
                      <MapPin className="size-3.5 shrink-0" />
                      <span className="truncate">
                        {donor.upazila}, {donor.district}
                      </span>
                    </p>
                    <p className="truncate text-sm">{donor.email}</p>
                  </div>
                  <BloodTag group={donor.bloodGroup} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
