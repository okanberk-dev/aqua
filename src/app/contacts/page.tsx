import Image from "next/image";
import hero from "@/assets/photos/hero.jpg";
import { LeadForm } from "@/components/forms/LeadForm";
import { LeadButton } from "@/components/forms/LeadProvider";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { JsonLd } from "@/components/seo/JsonLd";
import { TRAVEL } from "@/lib/content/location";
import { pageGraph, salesOffice } from "@/lib/schema";
import { abs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Contacts, sales offices and opening hours",
  description: `Call ${site.phone.display} or visit the sales pavilion of ${site.name} at ${site.location.streetAddress}, ${site.location.city}. Open every day from 10:00 to 20:00.`,
  path: "/contacts",
  card: "contacts",
};
export const metadata = pageMeta(META);

export default function ContactsPage() {
  const path = crumbs({ label: "Contacts" });
  return (
    <>
      <PageIntro
        path={path}
        title="Talk to us, or just come by"
        lead={`The sales team is here ${site.hours.label.toLowerCase()}. The show flats are at the sales pavilion, ${site.location.streetAddress}, next to House 1.`}
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 md:mt-14">
          <a href={site.phone.href} className="t-h1 underline decoration-field decoration-2 underline-offset-[0.18em] hover:decoration-lake">
            {site.phone.display}
          </a>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <a href={`mailto:${site.email}`} className="link t-lead inline-flex min-h-11 items-center">
              {site.email}
            </a>
            <LeadButton kind="visit" context="Contacts" className="btn btn-solid">
              Book a visit
            </LeadButton>
          </div>
        </div>
      </PageIntro>

      <section aria-labelledby="offices" className="wrap pb-16 md:pb-24">
        <SectionHead id="offices" title="Three places to meet" text={`All of them are open ${site.hours.label.toLowerCase()}. Book ahead and the plans you ask for will be on the table.`} />
        <ul className="grid gap-x-12 gap-y-10 lg:grid-cols-3">
          {site.offices.map((o) => (
            <li key={o.id} id={o.id} className="scroll-mt-28 border-t-[3px] border-lake pt-5">
              <h3 className="t-h3">{o.name}</h3>
              <address className="mt-3 not-italic">
                {o.street}
                <br />
                {site.location.city}
              </address>
              <p className="mt-3 max-w-[42ch] text-lake-soft">{o.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="write" className="bg-mist">
        <div className="wrap grid gap-x-12 gap-y-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="write" className="t-h2">
              Ask a question
            </h2>
            <p className="t-lead mt-4 max-w-[40ch]">Write what you would like to know. We answer within one working day.</p>
            <LeadForm kind="question" context="Contacts" className="mt-8 max-w-[480px]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-h2">How to get to the pavilion</h2>
            <dl className="mt-8">
              {TRAVEL.map((t) => (
                <div key={t.mode} className="grid grid-cols-[96px_1fr] gap-x-4 border-t border-field/50 py-4 sm:grid-cols-[132px_1fr]">
                  <dt className="font-semibold">{t.mode}</dt>
                  <dd>
                    {t.min} minutes from the city centre. {t.text}
                  </dd>
                </div>
              ))}
            </dl>
            <Image src={hero} alt="The houses at dusk with lights in the windows, trees in front and people walking past" sizes="(min-width: 1024px) 48vw, 100vw" placeholder="blur" className="mt-6 aspect-[16/9] w-full object-cover object-[50%_80%]" />
          </div>
        </div>
      </section>

      <JsonLd data={pageGraph({ ...META, type: "ContactPage", name: META.title, crumbs: path, main: abs("/contacts#pavilion"), extra: site.offices.map(salesOffice) })} />
    </>
  );
}
