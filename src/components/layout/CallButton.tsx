"use client";

import { useLead } from "@/components/forms/LeadProvider";
import { IconPhone } from "@/components/ui/Icons";
import { Loops } from "@/components/ui/Doodles";

export function CallButton() {
  const open = useLead();
  return (
    <button
      type="button"
      onClick={() => open("callback")}
      aria-label="Request a call back"
      className="group fixed bottom-4 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-ink bg-white text-ink shadow-[0_6px_24px_rgb(37_36_34/0.12)] transition-transform hover:scale-105 md:bottom-6 md:right-6 xl:h-16 xl:w-16"
    >
      <IconPhone size={22} />
      <Loops
        className="absolute -inset-4 h-[calc(100%+32px)] w-[calc(100%+32px)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:[animation:spin-slow_8s_linear_infinite]"
        instant
      />
    </button>
  );
}
