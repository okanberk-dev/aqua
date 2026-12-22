"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { IconClose } from "@/components/ui/Icons";
import type { LeadKind } from "@/lib/leads";
import { FORM } from "./copy";
import { LeadForm } from "./LeadForm";

type Open = (kind: LeadKind, context?: string) => void;
const Ctx = createContext<Open>(() => {});
export const useLead = () => useContext(Ctx);

/** Holds the one form dialog of the site; anything inside can open it with useLead() or <LeadButton>. */
export function LeadProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ kind: LeadKind; context?: string; n: number } | null>(null);

  const open = useCallback<Open>((kind, context) => setState((s) => ({ kind, context, n: (s?.n ?? 0) + 1 })), []);
  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const d = ref.current;
    if (state && d && !d.open) d.showModal();
  }, [state]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        onClose={() => setState(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-labelledby="lead-title"
        className="m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[500px] rounded-[16px] bg-white p-0 shadow-float open:animate-[float-in_180ms_var(--ease-out)]"
      >
        {state && (
          <div key={state.n} className="p-6 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <h2 id="lead-title" className="t-h2 !text-[32px]">
                {FORM[state.kind].title}
              </h2>
              <button type="button" onClick={close} aria-label="Close" className="btn-icon -mr-2 -mt-1 shrink-0">
                <IconClose size={24} />
              </button>
            </div>
            {state.context && <p className="mt-3 font-semibold">{state.context}</p>}
            <p className="mt-2">{FORM[state.kind].text}</p>
            <LeadForm kind={state.kind} context={state.context} onDone={close} className="mt-6" />
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}

/** Button that opens the form dialog; usable from server components. */
export function LeadButton({ kind, context, className, children }: { kind: LeadKind; context?: string; className?: string; children: ReactNode }) {
  const open = useLead();
  return (
    <button type="button" className={className} onClick={() => open(kind, context)}>
      {children}
    </button>
  );
}
