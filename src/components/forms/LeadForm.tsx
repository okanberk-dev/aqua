"use client";

import { useId, useState, type FormEvent } from "react";
import { submitLead, type LeadKind } from "@/lib/leads";
import { Tick } from "@/components/ui/Doodles";
import { cx } from "@/lib/format";

type Props = {
  kind: LeadKind;
  context?: string;
  dark?: boolean;
  withEmail?: boolean;
  withTimezone?: boolean;
  submitLabel?: string;
  className?: string;
  onDone?: () => void;
};

const TIMEZONES = ["GMT+0 (London)", "GMT+1 (Berlin)", "GMT+3 (Istanbul)", "GMT+4 (Dubai)"];

export function LeadForm({
  kind,
  context,
  dark,
  withEmail = true,
  withTimezone = false,
  submitLabel = "Send",
  className,
  onDone,
}: Props) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; consent?: string }>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const next: typeof errors = {};
    if (name.length < 2) next.name = "Please enter your name";
    if (phone.replace(/\D/g, "").length < 7) next.phone = "Please enter a valid phone number";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = "Please check the e-mail";
    if (!fd.get("consent")) next.consent = "Please accept the terms";
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    await submitLead({
      kind,
      name,
      phone,
      email: email || undefined,
      timezone: String(fd.get("timezone") ?? "") || undefined,
      context,
    });
    setState("done");
  }

  if (state === "done") {
    return (
      <div className={cx("flex flex-col items-start gap-4", className)} role="status">
        <Tick className="h-16 w-16" instant />
        <p className="t-h3">Thank you! Request received</p>
        <p className={cx("t-body max-w-[34ch]", dark && "text-white/70")}>
          Our specialist will contact you within the working day.
        </p>
        {onDone && (
          <button type="button" className={cx("btn btn-sm mt-2", dark ? "btn-white" : "btn-line")} onClick={onDone}>
            Close
          </button>
        )}
      </div>
    );
  }

  const field = (name: "name" | "phone" | "email", placeholder: string, type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="sr-only">
        {placeholder}
      </label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={name === "phone" ? "tel" : undefined}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${id}-${name}-err` : undefined}
        className={cx("input", dark && "input-dark")}
      />
      {errors[name] && (
        <p id={`${id}-${name}-err`} className="mt-1 text-[11px] text-orange">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className={cx("flex flex-col gap-2", className)}>
      {field("name", "Name", "text", "name")}
      {field("phone", "Phone", "tel", "tel")}
      {withEmail && field("email", "E-mail (optional)", "email", "email")}
      {withTimezone && (
        <div>
          <label htmlFor={`${id}-tz`} className="sr-only">
            Time zone
          </label>
          <select
            id={`${id}-tz`}
            name="timezone"
            defaultValue=""
            className={cx(
              "input appearance-none bg-[length:10px] bg-[right_14px_center] bg-no-repeat",
              "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23252422' stroke-width='1.2'/%3E%3C/svg%3E\")]",
            )}
          >
            <option value="">Time zone (optional)</option>
            {TIMEZONES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      )}
      <label className={cx("mt-3 flex items-start gap-2 text-[11px] leading-snug", dark ? "text-white/60" : "text-ash-50")}>
        <input
          type="checkbox"
          name="consent"
          defaultChecked
          className={cx("mt-[1px] h-3.5 w-3.5 shrink-0", dark ? "accent-white" : "accent-ink")}
        />
        <span>
          By submitting the form you agree to{" "}
          <a href="/privacy" target="_blank" className={cx("underline underline-offset-2", dark ? "text-white" : "text-ink")}>the terms of processing personal data</a>
        </span>
      </label>
      {errors.consent && <p className="text-[11px] text-orange">{errors.consent}</p>}
      <div className="mt-3">
        <button type="submit" disabled={state === "sending"} className={cx("btn btn-sm min-w-28", dark ? "btn-white" : "btn-solid")}>
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
