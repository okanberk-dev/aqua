"use client";

import { useState, type ReactNode } from "react";
import { IconCheck, IconCompare, IconHeart, IconShare } from "@/components/ui/Icons";
import { useCompare } from "@/lib/compare";
import { useFavorites } from "@/lib/favorites";
import { cx } from "@/lib/format";

/** With `label` a text button, without it a round icon button. */
function Action({ icon, text, on, label, onClick, className }: { icon: ReactNode; text: string; on?: boolean; label?: boolean; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label ? undefined : text}
      title={label ? undefined : text}
      onClick={onClick}
      className={cx(label ? "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-[1.5px] underline-offset-[0.24em] hover:decoration-[3px]" : cx("btn-icon", on && "!bg-lamp"), className)}
    >
      {icon}
      {label && text}
    </button>
  );
}

export function SaveButton({ id, label, className }: { id: number; label?: boolean; className?: string }) {
  const { has, toggle } = useFavorites();
  const on = has(id);
  return <Action icon={<IconHeart size={22} filled={on} />} text={label ? (on ? "Saved" : "Save") : on ? "Remove from saved homes" : "Save this home"} on={on} label={label} onClick={() => toggle(id)} className={className} />;
}

export function CompareButton({ id, label, className }: { id: number; label?: boolean; className?: string }) {
  const { has, toggle } = useCompare();
  const on = has(id);
  return <Action icon={<IconCompare size={22} />} text={label ? (on ? "In the comparison" : "Compare") : on ? "Remove from the comparison" : "Compare this home"} on={on} label={label} onClick={() => toggle(id)} className={className} />;
}

/** The share sheet on phones, a copied link elsewhere. */
export function ShareButton({ title, className }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* the person closed the sheet */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return (
    <>
      <Action icon={copied ? <IconCheck size={22} /> : <IconShare size={22} />} text={copied ? "Link copied" : "Share"} label onClick={share} className={className} />
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </>
  );
}
