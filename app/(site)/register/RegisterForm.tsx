"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { AuthShell } from "@/components/forms/AuthShell";
import { AvatarField } from "@/components/forms/AvatarField";
import { BloodGroupField, LocationFields } from "@/components/forms/LocationFields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { registerSchema } from "@/lib/schemas";
import { useSession } from "@/providers/SessionProvider";

type Values = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { refresh } = useSession();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(registerSchema), defaultValues: { image: "", district: "", upazila: "" } });
  const district = useWatch({ control, name: "district" });

  const submit = handleSubmit(async (values) => {
    const { confirmPassword: _unused, ...account } = values;
    void _unused;
    const { error } = await authClient.signUp.email(account);
    if (error) {
      toast.error(error.status === 429 ? "Too many attempts. Wait a minute and try again." : (error.message ?? "Could not create the account"));
      return;
    }
    await refresh();
    toast.success("Account created. Welcome to Raktosetu.");
    router.replace("/dashboard");
  });

  return (
    <AuthShell title="Join as a donor" intro="Your blood group and location help people nearby find you when it matters.">
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Controller
            control={control}
            name="image"
            render={({ field }) => <AvatarField value={field.value} onChange={field.onChange} error={errors.image?.message} />}
          />
        </div>
        <Input label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <BloodGroupField error={errors.bloodGroup?.message} {...register("bloodGroup")} />
        <span className="hidden sm:block" />
        <LocationFields
          district={district}
          districtProps={register("district", { onChange: () => setValue("upazila", "") })}
          upazilaProps={register("upazila")}
          errors={{ district: errors.district?.message, upazila: errors.upazila?.message }}
        />
        <Input label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
        <Input
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Button type="submit" size="lg" disabled={isSubmitting}>
            <UserPlus /> {isSubmitting ? "Creating account…" : "Create account"}
          </Button>
          <p className="text-sm text-ink-soft">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-cell underline">
              Log in
            </Link>
          </p>
        </div>
      </form>
    </AuthShell>
  );
}
