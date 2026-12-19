"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const journey = [
  ["Register", "Add your blood group and your upazila so nearby requests can reach you."],
  ["Respond", "Open a pending request and confirm that you will donate."],
  ["Donate", "Meet the requester at the hospital. Screening and donation take about 45 minutes."],
  ["Close the loop", "The requester marks the donation as done."],
];

const ready = ["You are between 18 and 60 years old", "You weigh at least 50 kg", "You feel well today", "Your last donation was over 3 months ago"];
const wait = ["You have a fever or an infection", "You are pregnant or breastfeeding", "You had surgery or a tattoo recently", "You are taking antibiotics"];

export function Featured() {
  return (
    <section className="bg-white py-16">
      <div className="shell">
        <h2 className="section-title">How a donation happens</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4 md:gap-5">
          {journey.map(([title, text], i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0.2 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18 }}
              className="relative border-t-2 border-cell pt-5"
            >
              <span className="absolute -top-4 grid size-8 place-items-center rounded-full bg-cell font-display font-bold text-white">{i + 1}</span>
              <h3 className="text-xl">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {[
            { title: "You are probably ready to donate if", items: ready, Icon: Check, tone: "bg-leaf-wash", mark: "text-leaf" },
            { title: "Wait and ask a doctor first if", items: wait, Icon: X, tone: "bg-plasma-wash", mark: "text-cell" },
          ].map(({ title, items, Icon, tone, mark }) => (
            <div key={title} className={`rounded-2xl p-7 ${tone}`}>
              <h3 className="text-2xl">{title}</h3>
              <ul className="mt-4 grid gap-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon className={`mt-0.5 size-5 shrink-0 ${mark}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">This is a general guide. The blood bank screens every donor and has the final say.</p>
      </div>
    </section>
  );
}
