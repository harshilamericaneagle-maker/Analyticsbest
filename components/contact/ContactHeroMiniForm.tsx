"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { trackFormSubmission } from "@/lib/analytics";

export function ContactHeroMiniForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const response = await fetch("/api/contact", {
      method: "POST",
      body: new FormData(form)
    });

    if (response.ok) {
      form.reset();
      setStatus("sent");
      trackFormSubmission("contact_hero_mini_form", true);
      return;
    }

    setStatus("error");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <MiniField label="First name" name="firstName" />
        <MiniField label="Last name" name="lastName" />
      </div>
      <MiniField label="Work email" name="email" type="email" />
      <label className="block">
        <span className="text-sm font-bold text-ink">Brief message</span>
        <textarea
          name="message"
          rows={3}
          required
          placeholder="What are you building? Cards, wallet, donations, reporting…"
          className="focus-ring mt-2 w-full rounded-2xl border border-violet/14 bg-white px-4 py-3 text-sm text-ink"
        />
      </label>
      <input type="hidden" name="company" value="Hero inquiry" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" className="w-full sm:w-auto">
          {status === "sending" ? "Sending..." : "Send message"}
        </Button>
        {status === "sent" ? (
          <p className="text-sm font-semibold text-violet">Thanks — we will follow up shortly.</p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm font-semibold text-red-700">Please check your email and message.</p>
        ) : null}
      </div>
    </form>
  );
}

function MiniField({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink">{label}</span>
      <input
        name={name}
        type={type}
        required={type === "email"}
        className="focus-ring mt-2 w-full rounded-2xl border border-violet/14 bg-white px-4 py-3 text-sm text-ink"
      />
    </label>
  );
}
