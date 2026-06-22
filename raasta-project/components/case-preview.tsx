import { Check, FileText, ShieldCheck } from "lucide-react";

export function CasePreview() {
  return (
    <div className="relative mx-auto max-w-lg lg:ml-auto">
      <div className="absolute -inset-10 -z-10 rounded-full bg-brand/10 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-white/80 bg-white shadow-glow">
        <div className="flex items-center justify-between border-b bg-slate-50/80 px-5 py-4"><div className="flex gap-1.5" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-red-300"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-300"/></div><span className="text-xs font-medium text-slate-400">Your case workspace</span><ShieldCheck className="h-4 w-4 text-brand"/></div>
        <div className="p-5 sm:p-7">
          <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-brand">Case type</p><h3 className="mt-2 text-xl font-bold">Inheritance Property Case</h3><p className="mt-1 text-sm text-muted">Lahore, Punjab</p></div><span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">In review</span></div>
          <div className="rounded-2xl border bg-canvas p-5"><div className="mb-4 flex items-center gap-2 text-sm font-semibold"><FileText className="h-4 w-4 text-brand"/>Documents needed</div><ul className="space-y-3 text-sm text-slate-700">{["Death Certificate", "NICOP", "Property Documents"].map((item) => <li key={item} className="flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check className="h-3 w-3"/></span>{item}</li>)}</ul></div>
          <div className="mt-5 rounded-2xl bg-brand p-5 text-white"><p className="text-xs font-semibold uppercase tracking-wider text-blue-200">Next step</p><p className="mt-2 font-semibold">Apply for Succession Certificate</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-white"/></div><p className="mt-2 text-xs text-blue-100">Step 2 of 3</p></div>
        </div>
      </div>
      <div className="absolute -bottom-7 -left-3 hidden rounded-2xl border bg-white p-4 shadow-card sm:flex sm:items-center sm:gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50"><ShieldCheck className="h-5 w-5 text-emerald-600"/></span><div><p className="text-xs text-muted">Built for remote access</p><p className="text-sm font-semibold">Clear. Private. Guided.</p></div></div>
    </div>
  );
}
