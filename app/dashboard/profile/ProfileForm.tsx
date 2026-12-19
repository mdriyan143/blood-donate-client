"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, Save } from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { AvatarField } from "@/components/forms/AvatarField";
import { BloodGroupField, LocationFields } from "@/components/forms/LocationFields";
import { PageHeading } from "@/components/PageHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { api, errorMessage } from "@/lib/api";
import { profileSchema } from "@/lib/schemas";
import { useSession } from "@/providers/SessionProvider";

export function ProfileForm() {
  const { user, refresh } = useSession();
  const [editing, setEditing] = useState(false);
  const saved = {
    name: user!.name,
    image: user!.image,
    bloodGroup: user!.bloodGroup,
    district: user!.district,
    upazila: user!.upazila,
  };
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof profileSchema>>({ resolver: zodResolver(profileSchema), values: saved });
  const district = useWatch({ control, name: "district" });

  const submit = handleSubmit(async (values) => {
    try {
      await api("/users/me", { method: "PATCH", auth: true, body: values });
      await refresh();
      setEditing(false);
      toast.success("Profile saved");
    } catch (e) {
      toast.error(errorMessage(e));
    }
  });

  return (
    <div className="max-w-3xl">
      <PageHeading title="Profile">Keep your details current so people can reach you.</PageHeading>
      <form onSubmit={submit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <div className="flex gap-2">
            <Badge tone={user!.role} />
            <Badge tone={user!.status} />
          </div>
          {editing ? (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  reset(saved);
                  setEditing(false);
                }}
              >
                Cancel
              </Button>
              <Button key="save" type="submit" disabled={isSubmitting}>
                <Save /> {isSubmitting ? "Saving…" : "Save"}
              </Button>
            </div>
          ) : (
            // Distinct keys stop this click from reaching the submit button that replaces it.
            <Button key="edit" onClick={() => setEditing(true)}>
              <Pencil /> Edit
            </Button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Controller
              control={control}
              name="image"
              render={({ field }) => (
                <AvatarField value={field.value} onChange={field.onChange} error={errors.image?.message} disabled={!editing} />
              )}
            />
          </div>
          <Input label="Name" disabled={!editing} error={errors.name?.message} {...register("name")} />
          <Input label="Email" value={user!.email} disabled readOnly hint="Email cannot be changed" />
          <BloodGroupField disabled={!editing} error={errors.bloodGroup?.message} {...register("bloodGroup")} />
          <span className="hidden sm:block" />
          <LocationFields
            district={district}
            districtProps={{ ...register("district", { onChange: () => setValue("upazila", "") }), disabled: !editing }}
            upazilaProps={{ ...register("upazila"), disabled: !editing }}
            errors={{ district: errors.district?.message, upazila: errors.upazila?.message }}
          />
        </div>
      </form>
    </div>
  );
}
