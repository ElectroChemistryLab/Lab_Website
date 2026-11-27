"use client";
import { useState } from "react";
import { lab } from "@/content/site";

// If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree or Web3Forms URL),
// messages are POSTed there. Otherwise the form opens the visitor's email app.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const field = "w-full rounded-md border border-line bg-bg px-3 py-3 text-base text-ink";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!endpoint) {
      const body = `${data.message}\n\n${data.name}${data.organisation ? `, ${data.organisation}` : ""}\n${data.email}`;
      window.location.href = `mailto:${lab.contact.email}?subject=${encodeURIComponent(`Enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      setState(res.ok ? "sent" : "error");
      if (res.ok) e.currentTarget.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-line bg-surface p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,.6)] sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">Name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="grid gap-1.5 text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">Organisation<input name="organisation" autoComplete="organization" className={field} /></label>
      <label className="grid gap-1.5 text-sm font-medium">Message<textarea name="message" required rows={5} className={`${field} resize-y`} /></label>
      <div className="flex flex-wrap items-center gap-4">
        <button disabled={state === "sending"} className="h-11 rounded-lg bg-powder px-6 font-semibold text-bg transition-colors hover:bg-head disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="text-sm text-mute">
          {state === "sent" && "Thanks, your message has been sent."}
          {state === "error" && `Something went wrong. Please email ${lab.contact.email}.`}
        </p>
      </div>
    </form>
  );
}
