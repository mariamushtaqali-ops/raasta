"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, Download, Search } from "lucide-react";
import type { WaitlistEntry } from "@/lib/supabase";

type SortKey = "created_at" | "email" | "country" | "interest";

function csvCell(value: string | null) { return `"${(value || "").replace(/"/g, '""')}"`; }

export function AdminDashboard({ entries }: { entries: WaitlistEntry[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("created_at");
  const [ascending, setAscending] = useState(false);
  const filtered = useMemo(() => entries.filter((entry) => Object.values(entry).some((value) => String(value || "").toLowerCase().includes(query.toLowerCase()))).sort((a,b) => String(a[sort]).localeCompare(String(b[sort])) * (ascending ? 1 : -1)), [entries, query, sort, ascending]);

  function updateSort(key: SortKey) { if (sort === key) setAscending((value) => !value); else { setSort(key); setAscending(true); } }
  function exportCsv() {
    const rows = [["Email","Country","Interest","Challenge","Date"], ...filtered.map((entry) => [entry.email,entry.country,entry.interest,entry.challenge || "",entry.created_at])];
    const blob = new Blob([rows.map((row) => row.map(csvCell).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `raasta-waitlist-${new Date().toISOString().slice(0,10)}.csv`; link.click(); URL.revokeObjectURL(url);
  }

  return <div className="mt-8 rounded-2xl border bg-white shadow-card"><div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between"><label className="relative block w-full max-w-md"><span className="sr-only">Search signups</span><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search email, country, interest…" className="field py-2.5 pl-9"/></label><button onClick={exportCsv} className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold hover:bg-canvas"><Download className="h-4 w-4"/>Export CSV</button></div><div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left text-sm"><thead className="bg-canvas text-xs uppercase tracking-wider text-muted"><tr>{[["email","Email"],["country","Country"],["interest","Interest"]].map(([key,label]) => <th key={key} className="px-5 py-4"><button className="inline-flex items-center gap-2" onClick={() => updateSort(key as SortKey)}>{label}<ArrowUpDown className="h-3 w-3"/></button></th>)}<th className="px-5 py-4">Challenge</th><th className="px-5 py-4"><button className="inline-flex items-center gap-2" onClick={() => updateSort("created_at")}>Date<ArrowUpDown className="h-3 w-3"/></button></th></tr></thead><tbody className="divide-y">{filtered.map((entry) => <tr key={entry.id} className="hover:bg-canvas/70"><td className="px-5 py-4 font-medium">{entry.email}</td><td className="px-5 py-4 text-muted">{entry.country}</td><td className="px-5 py-4"><span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-medium text-brand">{entry.interest}</span></td><td className="max-w-xs truncate px-5 py-4 text-muted" title={entry.challenge || ""}>{entry.challenge || "—"}</td><td className="whitespace-nowrap px-5 py-4 text-muted">{new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(entry.created_at))}</td></tr>)}</tbody></table>{filtered.length === 0 ? <p className="p-10 text-center text-sm text-muted">No signups match your search.</p> : null}</div></div>;
}
