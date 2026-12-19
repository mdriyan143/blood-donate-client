"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { api, errorMessage } from "@/lib/api";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";
import { Button } from "../ui/button";
import { Input, Textarea } from "../ui/field";

const schema = z.object({
  name: z.string().trim().min(2, "Tell us your name"),
  email: z.email("Enter a valid email address"),
  message: z.string().trim().min(10, "Write at least 10 characters").max(1500),
});

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const submit = handleSubmit(async (values) => {
    try {
      await api("/contact", { method: "POST", body: values });
      toast.success("Message sent. We will reply by email.");
      reset();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  });

  return (
    <section id="contact" className="shell scroll-mt-24 py-16">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[1fr_1.3fr]">
        <div className="bg-ink p-8 text-white sm:p-10">
          <h2 className="section-title">Contact us</h2>
          <p className="mt-3 leading-relaxed text-white/75">Ask about the platform, report a problem or tell us about a donation camp.</p>
          <a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`} className="mt-8 flex items-center gap-3 font-display text-2xl font-bold text-plasma">
            <Phone className="size-6" />
            {CONTACT_PHONE}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 flex items-center gap-3 break-all text-white/80">
            <Mail className="size-5 shrink-0" />
            {CONTACT_EMAIL}
          </a>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-4 p-8 sm:grid-cols-2 sm:p-10">
          <Input label="Your name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <Textarea label="Message" className="sm:col-span-2" error={errors.message?.message} {...register("message")} />
          <Button type="submit" disabled={isSubmitting} className="justify-self-start">
            <Send /> {isSubmitting ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
