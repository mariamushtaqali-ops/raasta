import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { Logo } from "@/components/logo";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Admin sign in | raasta", robots: { index: false, follow: false } };

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdminAuthenticated()) redirect("/admin");
  const { error } = await searchParams;
  return <main className="grid min-h-screen place-items-center bg-canvas px-5"><div className="w-full max-w-md rounded-3xl border bg-white p-7 shadow-card sm:p-9"><Logo/><div className="mt-10"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-brand"><LockKeyhole className="h-5 w-5"/></span><h1 className="mt-5 text-2xl font-bold">Admin dashboard</h1><p className="mt-2 text-sm text-muted">Enter the admin password to continue.</p></div><form method="post" action="/api/admin/login" className="mt-7 space-y-4"><label className="block text-sm font-medium text-slate-700">Password<input name="password" type="password" required autoComplete="current-password" className="field mt-2"/></label>{error ? <p role="alert" className="text-sm text-red-600">That password is incorrect.</p> : null}<button className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Sign in</button></form></div></main>;
}
