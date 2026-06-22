import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() { return <main className="grid min-h-screen place-items-center bg-canvas px-5 text-center"><div><div className="flex justify-center"><Logo/></div><p className="mt-12 text-sm font-bold text-brand">404</p><h1 className="mt-3 text-4xl font-bold">This route ends here.</h1><p className="mt-4 text-muted">Let&apos;s get you back onto a clearer path.</p><Link href="/" className="mt-8 inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white">Return home</Link></div></main>; }
