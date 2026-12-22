"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { submitLead, type LeadKind } from "@/lib/leads";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";
import { FORM } from "./copy";

type Errors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

export function LeadForm({ kind, context, className, onDone }: { kind: LeadKind; context?: string; className?: string; onDone?: () => void }) {
  const id = useId();
  const copy = FORM[kind];
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const found: Errors = {};
    if (text("name").length < 2) found.name = "Enter your name.";
    if (text("phone").replace(/\D/g, "").length < 7) found.phone = "Enter a phone number with at least 7 digits.";
    if (copy.email === "required" && !text("email")) found.email = "Enter the address we should send it to.";
    else if (text("email") && !/^\S+@\S+\.\S+$/.test(text("email"))) found.email = "Check the address: it needs an @ and a domain.";
    if (!data.get("consent")) found.consent = "Tick the box so that we may use your details to answer.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    try {
      await submitLead({ kind, name: text("name"), phone: text("phone"), email: text("email") || undefined, message: text("message") || undefined, context });
      setState("done");
    } catch {
      setState("failed");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className={className}>
        <p className="t-h3">{copy.done}</p>
        <p className="mt-2 max-w-[42ch]">{copy.next}</p>
        {onDone && (
          <button type="button" className="btn btn-line mt-6" onClick={onDone}>
            Close
          </button>
        )}
      </div>
    );
  }

  const field = (name: "name" | "phone" | "email", label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="label">
        {label}
      </label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
        className="field"
      />
      {errors[name] && (
        <p id={`${id}-${name}-error`} className="t-small mt-1.5 font-semibold text-brick">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className={cx("flex flex-col gap-5", className)}>
      {field("name", "Name", "text", "name")}
      {field("phone", "Phone", "tel", "tel")}
      {copy.email && field("email", copy.email === "required" ? "E-mail" : "E-mail (optional)", "email", "email")}
      {copy.message && (
        <div>
          <label htmlFor={`${id}-message`} className="label">
            {copy.message}
          </label>
          <textarea id={`${id}-message`} name="message" rows={3} className="field !h-auto py-3 leading-snug" />
        </div>
      )}
      <div>
        <label className="t-small flex items-start gap-3">
          <input type="checkbox" name="consent" className="check" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? `${id}-consent-error` : undefined} />
          <span>
            I agree that {site.developer.name} may use these details to answer me.{" "}
            <Link href="/privacy" target="_blank" className="link">
              Privacy notice
            </Link>
          </span>
        </label>
        {errors.consent && (
          <p id={`${id}-consent-error`} className="t-small mt-1.5 font-semibold text-brick">
            {errors.consent}
          </p>
        )}
      </div>
      {state === "failed" && (
        <p role="alert" className="font-semibold text-brick">
          This did not go through. Try again, or call {site.phone.display}.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="btn btn-solid self-start">
        {state === "sending" ? "Sending…" : copy.submit}
      </button>
    </form>
  );
}
