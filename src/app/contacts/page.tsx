import { pageMeta } from "@/lib/seo";
import { salesOffice } from "@/lib/schema";
import { fullAddress, site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { Contacts } from "@/components/home/Contacts";
import { QuestionsBlock } from "@/components/forms/QuestionsBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: "Contacts and sales offices",
  description: `Call ${site.phone.display} or visit the ${site.name} sales pavilion at ${fullAddress}. Open ${site.hours.label.toLowerCase()}.`,
  path: "/contacts",
});

export default function ContactsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Contacts" }]}
        title="Contacts"
        lead={`The ${site.name} sales team works ${site.hours.label.toLowerCase()}. Call ${site.phone.display}, write to ${site.email.toLowerCase()} or visit the sales pavilion at ${fullAddress}, where the show flats are.`}
      />

      <Contacts id="reach-us" />

      <section className="wrap pb-20 md:pb-28" aria-labelledby="offices">
        <SectionHead id="offices" title="Offices" text={`All offices are open ${site.hours.label.toLowerCase()}. Please book a visit so a manager can prepare the plans you are interested in.`} />
        <ul className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {site.offices.map((o, i) => (
            <Reveal as="li" key={o.id} delay={i * 90} id={o.id} className="flex min-h-[240px] flex-col justify-between rounded-sm bg-surface-2 p-5 xl:p-6">
              <span className="t-label">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <h3 className="t-ui">{o.city}</h3>
                <address className="mt-3 text-[15px] not-italic leading-snug tracking-[-0.02em] xl:text-[18px]">
                  {o.street}, {site.location.city}
                </address>
                <p className="t-body mt-3">{o.note}</p>
                <p className="t-label mt-4">{site.hours.label}</p>
              </span>
            </Reveal>
          ))}
        </ul>
      </section>

      <QuestionsBlock context="Contacts" />

      <JsonLd data={site.offices.map((o) => salesOffice(o))} />
    </>
  );
}
