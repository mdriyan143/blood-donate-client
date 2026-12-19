import geo from "@/data/geo.json";

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export const STATUSES = ["pending", "inprogress", "done", "canceled"] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];
export type DonationStatus = (typeof STATUSES)[number];

export const districts: { name: string; upazilas: string[] }[] = geo;
export const upazilasOf = (district: string) => districts.find((d) => d.name === district)?.upazilas ?? [];

export const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+880 1700-000000";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@raktosetu.example";
