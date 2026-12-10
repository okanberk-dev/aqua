"use client";

import { useState } from "react";
import { cx } from "@/lib/format";

/** Native share sheet on phones, copy-to-clipboard elsewhere. */
export function ShareButton({ title, className }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled – fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return (
    <button type="button" onClick={share} aria-label={copied ? "Link copied" : "Share this apartment"} title={copied ? "Link copied" : "Share"} className={cx("relative flex items-center justify-center", className)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v8h14v-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span aria-live="polite" className={cx("pointer-events-none absolute top-[calc(100%+6px)] whitespace-nowrap rounded-sm bg-white px-2 py-1 text-[11px] uppercase text-ink transition-opacity", copied ? "opacity-100" : "opacity-0")}>
        {copied ? "Link copied" : ""}
      </span>
    </button>
  );
}
