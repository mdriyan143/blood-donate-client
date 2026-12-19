"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { errorMessage } from "@/lib/api";
import { profileShape } from "@/lib/schemas";
import { useSession } from "@/providers/SessionProvider";
import { BloodGroupField, LocationFields } from "../forms/LocationFields";
import { Button } from "../ui/button";
import { Input, Textarea } from "../ui/field";

const text = (min: number, label: string) => z.string().trim().min(min, label);

export const requestSchema = z.object({
  recipientName: text(2, "Enter the recipient's name").max(60),
  district: profileShape.district,
  upazila: profileShape.upazila,
  hospitalName: text(3, "Enter the hospital name").max(120),
  fullAddress: text(5, "Enter the full address").max(200),
  bloodGroup: profileShape.bloodGroup,
  donationDate: z.string().min(1, "Choose the donation date"),
  donationTime: z.string().min(1, "Choose the donation time"),
  message: text(10, "Explain why blood is needed (at least 10 characters)").max(1000),
});

export type RequestValues = z.infer<typeof requestSchema>;

interface Props {
  initial?: RequestValues;
  submitLabel: string;
  /** Earliest selectable date, for new requests. */
  minDate?: string;
  disabled?: boolean;
  onSubmit: (values: RequestValues) => Promise<void>;
  requester?: { name: string; email: string };
}

export function RequestForm({ initial, submitLabel, minDate, disabled, onSubmit, requester }: Props) {
  const { user } = useSession();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RequestValues>({ resolver: zodResolver(requestSchema), defaultValues: initial ?? { district: "", upazila: "" } });
  const district = useWatch({ control, name: "district" });
  const who = requester ?? user!;

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values);
    } catch (e) {
      toast.error(errorMessage(e));
    }
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 sm:p-8">
      <Input label="Requester name" value={who.name} readOnly />
      <Input label="Requester email" value={who.email} readOnly />
      <Input label="Recipient name" error={errors.recipientName?.message} {...register("recipientName")} />
      <BloodGroupField error={errors.bloodGroup?.message} {...register("bloodGroup")} />
      <LocationFields
        district={district}
        labels={{ district: "Recipient district", upazila: "Recipient upazila" }}
        districtProps={register("district", { onChange: () => setValue("upazila", "") })}
        upazilaProps={register("upazila")}
        errors={{ district: errors.district?.message, upazila: errors.upazila?.message }}
      />
      <Input label="Hospital name" placeholder="Dhaka Medical College Hospital" error={errors.hospitalName?.message} {...register("hospitalName")} />
      <Input label="Full address line" placeholder="Zahir Raihan Rd, Dhaka" error={errors.fullAddress?.message} {...register("fullAddress")} />
      <Input label="Donation date" type="date" min={minDate} error={errors.donationDate?.message} {...register("donationDate")} />
      <Input label="Donation time" type="time" error={errors.donationTime?.message} {...register("donationTime")} />
      <Textarea
        label="Request message"
        className="sm:col-span-2"
        placeholder="Why is blood needed, and what should the donor know?"
        error={errors.message?.message}
        {...register("message")}
      />
      <Button type="submit" size="lg" disabled={disabled || isSubmitting} className="justify-self-start">
        {isSubmitting ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
