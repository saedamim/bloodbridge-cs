"use client";

import { Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const field = "w-full rounded-lg border border-input bg-card px-3 py-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

export function Contact() {
  // Opens the visitor's mail app until the server has a contact endpoint.
  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("BloodBridge enquiry")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-20">
      <SectionHeading title="Contact us" description="Questions about donating or using the platform? Write or call." />
      <Reveal className="grid overflow-hidden rounded-3xl border bg-card shadow-lg md:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-center gap-6 bg-sidebar p-8 text-sidebar-foreground">
          <p className="font-heading text-2xl font-semibold">Talk to us</p>
          <p className="flex items-center gap-3">
            <Phone className="size-5 shrink-0" aria-hidden /> {site.phone}
          </p>
          <p className="flex items-center gap-3 break-all">
            <Mail className="size-5 shrink-0" aria-hidden /> {site.email}
          </p>
        </div>
        <form onSubmit={send} className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Message
          <textarea name="message" required rows={5} className={field} />
        </label>
        <Button type="submit" size="xl" className="sm:col-span-2">Send message</Button>
        </form>
      </Reveal>
    </section>
  );
}
