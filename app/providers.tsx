"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { Chatbot } from "@/components/Chatbot";
import { SessionProvider } from "@/providers/SessionProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SessionProvider>
        {children}
        <Chatbot />
      </SessionProvider>
      <Toaster position="top-center" richColors />
    </MotionConfig>
  );
}
