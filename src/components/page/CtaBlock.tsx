import { LeadButton } from "@/components/forms/LeadProvider";
import type { LeadKind } from "@/lib/leads";
import { Ring } from "@/components/ui/Doodles";
import { site } from "@/lib/site";

export function CtaBlock({
  title,
  text,
  kind = "advice",
  context,
  button = "Get advice",
}: {
  title: string;
  text: string;
  kind?: LeadKind;
  context?: string;
  button?: string;
}) {
  return (
    <section className="wrap section-y !pt-0">
      <div className="relative grid-12 overflow-hidden rounded-card bg-ink px-5 py-10 text-white md:px-8 md:py-14 xl:px-10 xl:py-16">
        <h2 className="t-h2 col-span-4 md:col-span-7">{title}</h2>
        <div className="col-span-4 mt-6 md:col-span-4 md:col-start-9 md:mt-0">
          <p className="text-[13px] leading-snug text-white/70 xl:text-[14px]">{text}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <LeadButton kind={kind} context={context} className="btn btn-apricot">
              {button}
            </LeadButton>
            <a href={site.phone.href} className="btn btn-white">
              {site.phone.display}
            </a>
          </div>
        </div>
        <Ring className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-96 opacity-60" width={1.4} />
      </div>
    </section>
  );
}
