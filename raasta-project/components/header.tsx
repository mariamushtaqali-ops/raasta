"use client";

import { trackEvent } from "./analytics";
import { Logo } from "./logo";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="container-page flex h-20 items-center justify-between">
        <Logo />
        <nav aria-label="Main navigation" className="flex items-center gap-5">
          <a href="#how-it-works" className="hidden text-sm font-medium text-muted transition hover:text-ink sm:block">How it works</a>
          <a href="#waitlist" onClick={() => trackEvent("CTA Click", { location: "header" })} className="rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand">Join waitlist</a>
        </nav>
      </div>
    </header>
  );
}
