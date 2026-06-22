import { Footer } from "./footer";
import { Logo } from "./logo";

export function LegalLayout({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return <><header className="border-b"><div className="container-page flex h-20 items-center"><Logo/></div></header><main className="container-page max-w-4xl py-16 sm:py-24"><p className="text-sm font-semibold text-brand">LEGAL</p><h1 className="mt-3 text-4xl font-bold sm:text-5xl">{title}</h1><p className="mt-4 text-sm text-muted">Last updated: {updated}</p><article className="prose mt-12 max-w-none space-y-9 text-[15px] leading-7 text-muted">{children}</article></main><Footer/></>;
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) { return <section><h2 className="mb-3 text-xl font-bold text-ink">{title}</h2><div className="space-y-3">{children}</div></section>; }
