"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { AuthShell } from "@/components/forms/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { loginSchema, safeNext } from "@/lib/schemas";
import { useSession } from "@/providers/SessionProvider";

export function LoginForm({ next }: { next: string | null }) {
  const router = useRouter();
  const { refresh } = useSession();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) });

  const submit = handleSubmit(async (values) => {
    const { error } = await authClient.signIn.email(values);
    if (error) {
      toast.error(error.status === 429 ? "Too many attempts. Wait a minute and try again." : (error.message ?? "Could not log in"));
      return;
    }
    await refresh();
    toast.success("Logged in");
    router.replace(safeNext(next));
  });

  return (
    <AuthShell title="Welcome back" intro="Log in to respond to requests, post your own and manage your donations.">
      <form onSubmit={submit} noValidate className="grid max-w-md gap-4">
        <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Input label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
        <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2">
          <LogIn /> {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
        <p className="text-sm text-ink-soft">
          New to Raktosetu?{" "}
          <Link href="/register" className="font-semibold text-cell underline">
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
