"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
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
      return;
    }

    setStatus("error");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[2rem] border border-violet/14 bg-white p-6 shadow-[0_20px_60px_rgba(124,58,237,0.12)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="firstName" />
        <Field label="Last name" name="lastName" />
        <Field label="Work email" name="email" type="email" />
        <Field label="Company" name="company" />
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-bold text-ink">What are you building?</span>
        <textarea
          name="message"
          rows={6}
          required
          className="focus-ring mt-2 w-full rounded-2xl border border-violet/14 bg-white px-4 py-3 text-sm text-ink shadow-none"
          placeholder="Tell us about payment acceptance, payouts, billing, issuing, or platform goals."
        />
      </label>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit">{status === "sending" ? "Sending..." : "Request demo"}</Button>
        {status === "sent" ? <p className="text-sm font-semibold text-violet">Thanks. We will follow up shortly.</p> : null}
        {status === "error" ? <p className="text-sm font-semibold text-red-700">Please check your details and try again.</p> : null}
      </div>
    </form>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink">{label}</span>
      <input
        name={name}
        type={type}
        required
        className="focus-ring mt-2 w-full rounded-2xl border border-violet/14 bg-white px-4 py-3 text-sm text-ink shadow-none"
      />
    </label>
  );
}
