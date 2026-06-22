import { ArrowDown, ArrowRight, BadgeCheck, BookOpenCheck, FileCheck2, Globe2, Gavel, Home, KeyRound, Landmark, Scale, SearchCheck, ShieldQuestion, Users, Waypoints } from "lucide-react";
import { CasePreview } from "@/components/case-preview";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WaitlistForm } from "@/components/waitlist-form";

const problems = [
  { title: "Confusing legal processes", text: "Understand what happens, in what order, without deciphering legal language.", icon: Waypoints },
  { title: "Unclear documentation", text: "Know which documents you need before the back-and-forth begins.", icon: FileCheck2 },
  { title: "Managing issues remotely", text: "Move your case forward without booking a flight or relying on guesswork.", icon: Globe2 },
  { title: "Not knowing who to trust", text: "Find the right kind of verified professional when your case needs one.", icon: ShieldQuestion },
];

const useCases = [
  { title: "Inheritance Cases", description: "Navigate succession, ownership, and heir documentation.", icon: Landmark },
  { title: "Property Transfers", description: "Understand the steps, papers, and parties involved.", icon: Home },
  { title: "Power of Attorney", description: "Prepare the right authority for someone acting in Pakistan.", icon: KeyRound },
  { title: "Property Disputes", description: "Clarify options and organise the facts of your matter.", icon: Gavel },
  { title: "Land Verification", description: "Know what to check before you buy, sell, or inherit.", icon: SearchCheck },
  { title: "Family Legal Matters", description: "Get oriented around cross-border family processes.", icon: Users },
];

const faqs = [
  ["What is raasta?", "raasta is a guided platform being designed to help overseas Pakistanis understand and navigate property and legal processes in Pakistan."],
  ["Is this a law firm?", "No. raasta is not a law firm and does not provide legal advice. It helps you understand processes, prepare information, and identify when and where professional help may be needed."],
  ["Is this free?", "Joining the waitlist is free. We are still validating the product and will share clear pricing with early-access members before launch."],
  ["Who is this for?", "It is built for Pakistanis living abroad who need to manage inheritance, property, power of attorney, verification, disputes, or family legal processes in Pakistan."],
  ["When will it launch?", "We are preparing a limited early-access release. Waitlist members will be the first to receive an invitation and help shape what we build."],
];

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "raasta", applicationCategory: "BusinessApplication", operatingSystem: "Web",
    description: "Guided legal and property process navigation for overseas Pakistanis.", offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/PreOrder" },
  };
  return (
    <main className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <section className="relative overflow-hidden border-b bg-[linear-gradient(180deg,#F3F7FF_0%,#FFFFFF_92%)] pb-24 pt-32 sm:pt-40 lg:pb-32">
        <div className="dot-grid absolute inset-x-0 top-0 -z-0 h-[620px] opacity-60" />
        <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
          <div className="animate-rise">
            <span className="eyebrow"><BadgeCheck className="mr-1.5 h-3.5 w-3.5"/>Built for overseas Pakistanis</span>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-[64px]">Finally understand your Pakistan <span className="text-brand">property &amp; legal issues</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">Get step-by-step guidance for inheritance, property transfer, power of attorney, and legal processes in Pakistan, built specifically for overseas Pakistanis.</p>
            <div className="mt-8 max-w-xl rounded-2xl border bg-white p-5 shadow-card sm:p-6"><WaitlistForm location="hero" /></div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted"><span className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-emerald-600"/>No obligation</span><span className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-emerald-600"/>Early access priority</span><span className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-emerald-600"/>Shape the product</span></div>
          </div>
          <div className="animate-rise [animation-delay:150ms]"><CasePreview /></div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page"><div className="max-w-2xl"><span className="eyebrow">The problem</span><h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Getting things done in Pakistan shouldn&apos;t feel impossible</h2><p className="mt-5 text-lg text-muted">Distance turns even routine processes into uncertainty. raasta brings the moving parts into one clear view.</p></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{problems.map(({ title, text, icon: Icon }) => <article key={title} className="rounded-2xl border bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand/30"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-brand"><Icon className="h-5 w-5"/></span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}</div>
        </div>
      </section>

      <section id="how-it-works" className="section-space bg-canvas">
        <div className="container-page"><div className="text-center"><span className="eyebrow">How it works</span><h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Your personal Pakistan case navigator</h2><p className="mx-auto mt-5 max-w-2xl text-lg text-muted">From “where do I even begin?” to a practical plan you can act on.</p></div>
          <div className="relative mt-14 grid gap-5 md:grid-cols-3"><div className="absolute left-[16%] right-[16%] top-9 hidden border-t border-dashed border-brand/30 md:block"/>{[
            ["01", "Describe your issue", "Tell us the situation in plain language, from wherever you are."], ["02", "Receive a guided action plan", "See the process, required documents, and the next practical step."], ["03", "Get connected to the right help", "When needed, understand which professional is appropriate for your case."],
          ].map(([number, title, text]) => <article key={number} className="relative rounded-2xl border bg-white p-7 shadow-card"><span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-brand text-sm font-bold text-white shadow-lg shadow-brand/20">{number}</span><h3 className="mt-7 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="eyebrow">Built around real needs</span><h2 className="max-w-2xl text-3xl font-bold sm:text-4xl lg:text-5xl">One clear starting point, whatever brought you here</h2></div><p className="max-w-md text-muted">We&apos;re beginning with the issues overseas Pakistanis tell us create the most friction.</p></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{useCases.map(({ title, description, icon: Icon }) => <article key={title} className="group rounded-2xl border p-6 transition hover:border-brand/30 hover:bg-brand/[.02]"><div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-ink transition group-hover:bg-brand group-hover:text-white"><Icon className="h-5 w-5"/></span><ArrowRight className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand"/></div><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{description}</p></article>)}</div>
        </div>
      </section>

      <section className="section-space bg-ink text-white">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr]"><div><span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200">Example journey</span><h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">From a difficult question to a clear next step</h2><blockquote className="mt-7 border-l-2 border-brand pl-5 text-xl leading-8 text-slate-300">“My father passed away and left property in Lahore.”</blockquote><p className="mt-6 text-sm leading-6 text-slate-400">Every situation is different. raasta helps you organise yours before you spend time or money taking action.</p></div>
          <ol className="space-y-3">{[[BookOpenCheck,"Identify inheritance process","See which process likely applies to the property and family situation."],[FileCheck2,"Generate document checklist","Collect the right records without repeated requests from Pakistan."],[Scale,"Explain next legal steps","Understand what comes next and which decisions need professional advice."],[Users,"Connect with an appropriate professional","Know the type of expert you need when it is time to involve one."]].map(([Icon,title,text], index) => { const JourneyIcon = Icon as typeof BookOpenCheck; return <li key={String(title)} className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white"><JourneyIcon className="h-5 w-5"/></span><div><p className="text-xs font-semibold uppercase tracking-wider text-blue-300">Step {index+1}</p><h3 className="mt-1 font-semibold">{String(title)}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{String(text)}</p></div>{index < 3 ? <ArrowDown className="ml-auto hidden h-4 w-4 text-slate-600 sm:block"/> : null}</li>})}</ol>
        </div>
      </section>

      <section id="waitlist" className="section-space bg-brand text-white">
        <div className="container-page grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center"><div><span className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100">Early access</span><h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Help build the clearer way forward</h2><p className="mt-5 max-w-xl text-lg leading-8 text-blue-100">Join overseas Pakistanis helping us shape a product around real cases, not assumptions.</p></div><div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur sm:p-8"><WaitlistForm location="final" dark /></div></div>
      </section>

      <section className="section-space">
        <div className="container-page grid gap-12 lg:grid-cols-[.65fr_1fr]"><div><span className="eyebrow">Questions, answered</span><h2 className="text-3xl font-bold sm:text-4xl">Before you join</h2><p className="mt-4 text-muted">A straightforward product deserves straightforward answers.</p></div><div className="divide-y divide-line border-y">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>{question}</span><span className="text-xl font-light text-brand transition group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-3 text-sm leading-7 text-muted">{answer}</p></details>)}</div></div>
      </section>
      <Footer />
    </main>
  );
}
