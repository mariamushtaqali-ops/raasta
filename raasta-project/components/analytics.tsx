"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global { interface Window { plausible?: (event: string, options?: { props?: Record<string, string> }) => void } }

export function trackEvent(event: string, props?: Record<string, string>) {
  window.plausible?.(event, props ? { props } : undefined);
}

export function Analytics() {
  const pathname = usePathname();
  const initialRender = useRef(true);
  useEffect(() => {
    // The Plausible script records the initial load; only track client-side navigation here.
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    window.plausible?.("pageview", { props: { path: pathname } });
  }, [pathname]);
  return null;
}
