import { ContactSection } from "@/components/home/ContactSection";
import { Featured } from "@/components/home/Featured";
import { Hero } from "@/components/home/Hero";
import { UrgentRequests } from "@/components/home/UrgentRequests";

export default function HomePage() {
  return (
    <>
      <Hero />
      <UrgentRequests />
      <Featured />
      <ContactSection />
    </>
  );
}
