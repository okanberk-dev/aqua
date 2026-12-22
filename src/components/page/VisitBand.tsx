import Link from "next/link";
import { LeadButton } from "@/components/forms/LeadProvider";
import { keep } from "@/components/ui/keep";
import type { LeadKind } from "@/lib/leads";
import { site } from "@/lib/site";

/** The last thing on most pages: come and see it, or call. */
export function VisitBand({
  title = "See it before you decide",
  text = "We show you the show flats in House 1, the courtyard and the way to the lake. It takes about 40 minutes and commits you to nothing.",
  kind = "visit",
  button = "Book a visit",
  context,
}: {
  title?: string;
  text?: string;
  kind?: LeadKind;
  button?: string;
  context?: string;
}) {
  return (
    <section className="bg-mist">
      <div className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="t-h2 max-w-[20ch]">{keep(title)}</h2>
          <p className="t-lead mt-4 max-w-[54ch]">{keep(text)}</p>
          <LeadButton kind={kind} context={context} className="btn btn-solid mt-8">
            {button}
          </LeadButton>
        </div>
        <address className="not-italic lg:col-span-4 lg:col-start-9">
          <p className="font-semibold">{site.offices[0].name}</p>
          <p>
            {site.location.streetAddress}, {site.location.city} {site.location.postalCode}
            <br />
            {site.hours.label}
          </p>
          <a href={site.phone.href} className="t-fig mt-4 inline-flex min-h-11 items-center text-[24px] underline decoration-field decoration-[1.5px] underline-offset-[0.24em] hover:decoration-lake">
            {site.phone.display}
          </a>
          <p className="mt-2">
            <Link href="/contacts" className="link inline-flex min-h-11 items-center">
              All offices and a contact form
            </Link>
          </p>
        </address>
      </div>
    </section>
  );
}
