import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="raasta home" className={`inline-flex items-center gap-2.5 rounded-md text-lg font-bold tracking-[-0.04em] ${light ? "text-white" : "text-ink"}`}>
      <span className={`grid h-8 w-8 place-items-center rounded-lg ${light ? "bg-white text-brand" : "bg-brand text-white"}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2"><path d="M6 19V9a3 3 0 0 1 3-3h9"/><path d="m14 2 4 4-4 4"/><circle cx="6" cy="19" r="2"/></svg>
      </span>
      raasta<span className={light ? "text-blue-300" : "text-brand"}>.</span>
    </Link>
  );
}
