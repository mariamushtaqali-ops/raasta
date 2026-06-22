import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-12 text-slate-400">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
          <div className="max-w-sm"><Logo light /><p className="mt-4 text-sm leading-6">Clearer paths through Pakistan&apos;s property and legal processes, wherever you live.</p></div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <Link href="/#how-it-works" className="hover:text-white">About</Link>
            <a href="mailto:hello@raasta.pk" className="hover:text-white">Contact</a>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs">© {new Date().getFullYear()} raasta. All rights reserved. raasta is not a law firm and does not provide legal advice.</div>
      </div>
    </footer>
  );
}
