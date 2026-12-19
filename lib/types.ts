import type { BloodGroup, DonationStatus } from "./constants";

export type Role = "donor" | "volunteer" | "admin";
export type UserStatus = "active" | "blocked";

export interface User {
  id: string;
  name: string;
  email: string;
  image: string;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  role: Role;
  status: UserStatus;
}

export interface DonationRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  district: string;
  upazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  message: string;
  status: DonationStatus;
  donor: { id: string; name: string; email: string } | null;
}

export type PublicRequest = Pick<
  DonationRequest,
  "id" | "recipientName" | "district" | "upazila" | "hospitalName" | "bloodGroup" | "donationDate" | "donationTime" | "status"
>;

export type Donor = Pick<User, "id" | "name" | "email" | "image" | "bloodGroup" | "district" | "upazila">;

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Fund {
  id: string;
  userName: string;
  amount: number;
  createdAt: string;
}
