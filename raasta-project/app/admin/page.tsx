import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CalendarDays, Users } from "lucide-react";
import { AdminDashboard } from "@/components/admin-dashboard";
import { Logo } from "@/components/logo";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin, type WaitlistEntry } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Waitlist admin | raasta", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
  const { data, error } = await getSupabaseAdmin().from("waitlist").select("id,email,country,interest,challenge,created_at").order("created_at", { ascending: false }).limit(5000);
  if (error) throw new Error("Could not load waitlist data.");
  const entries = (data || []) as WaitlistEntry[];
  const lastSevenDays = entries.filter((entry) => Date.now() - new Date(entry.created_at).getTime() < 7 * 86400000).length;
  return <main className="min-h-screen bg-canvas"><header className="border-b bg-white"><div className="container-page flex h-20 items-center justify-between"><Logo/><form method="post" action="/api/admin/logout"><button className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-canvas">Sign out</button></form></div></header><div className="container-page py-10"><div><p className="text-sm font-semibold text-brand">WAITLIST</p><h1 className="mt-2 text-3xl font-bold">Signup dashboard</h1><p className="mt-2 text-muted">A live view of qualified early-access interest.</p></div><div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border bg-white p-6 shadow-card"><Users className="h-5 w-5 text-brand"/><p className="mt-5 text-3xl font-bold">{entries.length.toLocaleString()}</p><p className="mt-1 text-sm text-muted">Total signups</p></div><div className="rounded-2xl border bg-white p-6 shadow-card"><CalendarDays className="h-5 w-5 text-emerald-600"/><p className="mt-5 text-3xl font-bold">{lastSevenDays.toLocaleString()}</p><p className="mt-1 text-sm text-muted">Signups in the last 7 days</p></div></div><AdminDashboard entries={entries}/></div></main>;
}
