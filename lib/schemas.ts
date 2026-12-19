import { z } from "zod";
import { BLOOD_GROUPS } from "./constants";

export const profileShape = {
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  image: z.string().min(1, "Upload an avatar photo"),
  bloodGroup: z.enum(BLOOD_GROUPS, { error: "Select your blood group" }),
  district: z.string().min(1, "Select a district"),
  upazila: z.string().min(1, "Select an upazila"),
};

export const profileSchema = z.object(profileShape);

export const registerSchema = z
  .object({
    ...profileShape,
    email: z.email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .max(128)
      .regex(/[a-zA-Z]/, "Include at least one letter")
      .regex(/\d/, "Include at least one number"),
    confirmPassword: z.string().min(1, "Type the password again"),
  })
  .refine((v) => v.password === v.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

/** Only allow redirects back into this site. */
export const safeNext = (next: string | null) => (next?.startsWith("/") && !/^\/[/\\]/.test(next) ? next : "/dashboard");
