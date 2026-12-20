"use client";

import { motion } from "framer-motion";
import { Search, UserPlus } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { CompatibilityBridge } from "./CompatibilityBridge";

export function Hero() {
  return (
    <section className="bg-cell text-white">
      <div className="shell grid items-center gap-10 py-12 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-5xl leading-[1.02] font-extrabold sm:text-6xl xl:text-7xl">Someone near you needs your blood group.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
            LifePulse connects donors and patients across all 64 districts of Bangladesh. Register once, and help when a request comes up close to home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="plasma" size="lg">
              <Link href="/register">
                <UserPlus /> Join as a donor
              </Link>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="/search">
                <Search /> Search Donors
              </Link>
            </Button>
          </div>
        </motion.div>
        <CompatibilityBridge />
      </div>
    </section>
  );
}
