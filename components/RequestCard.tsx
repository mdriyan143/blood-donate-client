import { CalendarDays, Clock, Hospital, MapPin } from "lucide-react";
import Link from "next/link";
import { formatDate, formatTime } from "@/lib/format";
import type { PublicRequest } from "@/lib/types";
import { Button } from "./ui/button";

export function RequestCard({ request }: { request: PublicRequest }) {
  return (
    <article className="flex h-full overflow-hidden rounded-2xl border border-line bg-white">
      <div className="flex w-21 shrink-0 flex-col items-center justify-center bg-cell text-white">
        <span className="font-display text-3xl font-extrabold">{request.bloodGroup}</span>
        <span className="text-xs text-white/80">needed</span>
      </div>
      <div className="perforation" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <h3 className="truncate text-lg">{request.recipientName}</h3>
        <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-ink-soft">
          {[
            [MapPin, `${request.upazila}, ${request.district}`],
            [Hospital, request.hospitalName],
            [CalendarDays, formatDate(request.donationDate)],
            [Clock, formatTime(request.donationTime)],
          ].map(([Icon, text], i) => {
            const I = Icon as typeof MapPin;
            return (
              <li key={i} className="flex min-w-0 items-center gap-2">
                <I className="size-4 shrink-0" />
                <span className="truncate">{text as string}</span>
              </li>
            );
          })}
        </ul>
        <Button asChild variant="outline" size="sm" className="mt-4 self-start">
          <Link href={`/donation-requests/${request.id}`}>View details</Link>
        </Button>
      </div>
    </article>
  );
}
