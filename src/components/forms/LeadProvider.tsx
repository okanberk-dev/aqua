"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { LeadKind } from "@/lib/leads";
import { LeadForm } from "./LeadForm";
import { IconClose } from "@/components/ui/Icons";
import { Ring } from "@/components/ui/Doodles";

type Open = (kind: LeadKind, context?: string) => void;
const Ctx = createContext<Open>(() => {});
export const useLead = () => useContext(Ctx);

const COPY: Record<LeadKind, { title: string; text: string; submit: string }> = {
  register: {
    title: "Register",
    text: "Leave your contacts – we will send the price list and invite you to the sales start.",
    submit: "Register",
  },
  callback: { title: "Request a call", text: "We will call you back within 15 minutes during working hours.", submit: "Call me" },
  request: { title: "Leave a request", text: "A mortgage specialist will pick the best offer for you.", submit: "Send" },
  booking: { title: "Book the apartment", text: "We will hold the apartment for you for 3 days free of charge.", submit: "Book" },
  advice: { title: "Get advice", text: "Our specialist will answer any questions about this apartment.", submit: "Send" },
  question: { title: "Ask a question", text: "Fill out the form and our specialist will consult you.", submit: "Send" },
};

export function LeadProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<{ kind: LeadKind; context?: string; n: number } | null>(null);

  const open = useCallback<Open>((kind, context) => setState((s) => ({ kind, context, n: (s?.n ?? 0) + 1 })), []);
  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const d = ref.current;
    if (state && d && !d.open) d.showModal();
  }, [state]);

  const copy = state ? COPY[state.kind] : COPY.register;

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        onClose={() => setState(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-labelledby="lead-title"
        className="m-auto w-[calc(100%-24px)] max-w-[520px] overflow-visible rounded-frame bg-white p-0 text-ink open:animate-[rise-in_.5s_var(--ease-soft)]"
      >
        {state && (
          <div className="relative p-6 md:p-10" key={state.n}>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="btn btn-line btn-icon btn-sm absolute right-4 top-4 !w-9 md:right-6 md:top-6"
            >
              <IconClose size={16} />
            </button>
            <div className="relative mb-3 inline-block">
              <h2 id="lead-title" className="t-h1 relative z-10 !text-[clamp(30px,3vw,48px)]">
                {copy.title}
              </h2>
              <Ring className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+32px)]" delay={300} />
            </div>
            <p className="t-body mb-6 max-w-[38ch]">{copy.text}</p>
            {state.context && <p className="t-ui mb-5 text-ash-50">{state.context}</p>}
            <LeadForm kind={state.kind} context={state.context} submitLabel={copy.submit} onDone={close} />
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}

/** Button that opens the lead dialog – usable from server components. */
export function LeadButton({
  kind,
  context,
  className,
  children,
}: {
  kind: LeadKind;
  context?: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useLead();
  return (
    <button type="button" className={className} onClick={() => open(kind, context)}>
      {children}
    </button>
  );
}
