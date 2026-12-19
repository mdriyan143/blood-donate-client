import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-4 p-6 text-center">
      <Logo />
      <h1 className="section-title mt-6">This page does not exist</h1>
      <p className="text-ink-soft">The address may be mistyped, or the page has moved.</p>
      <Button asChild>
        <Link href="/">Go to the home page</Link>
      </Button>
    </main>
  );
}
