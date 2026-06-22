"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { trackEvent } from "./analytics";

const countries = ["United Kingdom", "United Arab Emirates", "Saudi Arabia", "Canada", "United States", "Australia", "Other"];
const interests = ["Inheritance", "Property Transfer", "Power of Attorney", "Property Dispute", "Land Verification", "Family Legal Matter", "Other"];

export function WaitlistForm({ location, dark = false }: { location: "hero" | "final"; dark?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("loading");
    setMessage("");
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Something went wrong. Please try again.");
      setStatus("success");
      trackEvent("Waitlist Submission", { location, interest: String(data.interest) });
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className={`rounded-2xl border p-5 ${dark ? "border-white/15 bg-white/10 text-white" : "border-emerald-200 bg-emerald-50 text-emerald-950"}`}>
        <CheckCircle2 className="mb-3 h-6 w-6 text-emerald-500" />
        <p className="font-semibold">You&apos;re on the waitlist.</p>
        <p className={`mt-1 text-sm ${dark ? "text-blue-100" : "text-emerald-800"}`}>We&apos;ll let you know when early access opens.</p>
      </div>
    );
  }

  const labelStyle = dark ? "text-blue-100" : "text-slate-700";
  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={`text-sm font-medium ${labelStyle}`}>Email address <span aria-hidden="true">*</span><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="field mt-2 text-ink" /></label>
        <label className={`text-sm font-medium ${labelStyle}`}>Country <span aria-hidden="true">*</span><select name="country" required defaultValue="" className="field mt-2 text-ink"><option value="" disabled>Select country</option>{countries.map((country) => <option key={country}>{country}</option>)}</select></label>
      </div>
      <label className={`text-sm font-medium ${labelStyle}`}>Main interest <span aria-hidden="true">*</span><select name="interest" required defaultValue="" className="field mt-2 text-ink"><option value="" disabled>Select your main interest</option>{interests.map((interest) => <option key={interest}>{interest}</option>)}</select></label>
      <label className={`text-sm font-medium ${labelStyle}`}>Biggest challenge <span className={`font-normal ${dark ? "text-blue-200" : "text-slate-400"}`}>(optional)</span><textarea name="challenge" rows={location === "hero" ? 2 : 3} maxLength={1000} placeholder="What are you trying to get done?" className="field mt-2 resize-none text-ink" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {status === "error" ? <p role="alert" className={`text-sm ${dark ? "text-red-200" : "text-red-600"}`}>{message}</p> : null}
      <button type="submit" disabled={status === "loading"} onClick={() => trackEvent("CTA Click", { location })} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-70 ${dark ? "bg-white text-brand hover:bg-blue-50" : "bg-brand text-white hover:bg-brand-dark"}`}>
        {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" />Joining…</> : <>Join Waitlist <ArrowRight className="h-4 w-4" /></>}
      </button>
      <p className={`text-center text-xs ${dark ? "text-blue-200" : "text-slate-400"}`}>No spam. Just thoughtful product updates and early access.</p>
    </form>
  );
}
