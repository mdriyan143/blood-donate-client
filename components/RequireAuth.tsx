"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import type { Role } from "@/lib/types";
import { useSession } from "@/providers/SessionProvider";
import { ErrorState, Spinner } from "./states";

/**
 * Renders private content only after the session check has finished, so a
 * reload never bounces a signed-in user to the login page.
 */
export function RequireAuth({ roles, children }: { roles?: Role[]; children: React.ReactNode }) {
  const { user, loading, error, refresh } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const signedOut = !loading && !user && !error;

  useEffect(() => {
    if (signedOut) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [signedOut, pathname, router]);

  if (error) return <ErrorState message={error} onRetry={() => void refresh()} />;
  if (loading || !user) return <Spinner label="Checking your session" />;
  if (roles && !roles.includes(user.role)) {
    return <ErrorState message="Your role does not have access to this page." />;
  }
  return <>{children}</>;
}
