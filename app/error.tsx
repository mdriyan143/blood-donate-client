"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-[60vh] place-content-center justify-items-center gap-4 p-6 text-center">
      <h1 className="section-title">This page could not load</h1>
      <p className="text-ink-soft">Try again. If it keeps happening, go back to the home page.</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
