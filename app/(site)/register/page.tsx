import type { Metadata } from "next";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = { title: "Join as a donor" };

export default function RegisterPage() {
  return <RegisterForm />;
}
