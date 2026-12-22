import { LeadButton } from "@/components/forms/LeadProvider";
import { FaqList } from "@/components/page/FaqList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { DOCUMENTS } from "@/lib/content/project";
import type { QA } from "@/lib/content/purchase";
import { faqPage, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Permits, contracts and warranty terms",
  description: `Documents of ${site.name}: planning consent, building permits, the project declaration, a sample purchase agreement, escrow and warranty terms, on request.`,
  path: "/documents",
  card: "documents",
};
export const metadata = pageMeta(META);

const FAQ: QA[] = [
  { q: "Which documents should I read before I sign?", a: "The planning consent and the building permit for your house, the project declaration, the sample purchase agreement and the escrow terms. Together they say what is built, by when, and where your money is until then." },
  { q: "How long is the warranty?", a: "5 years on the building and 3 years on heating, plumbing and electrics, counted from the handover." },
  { q: "Can my own lawyer read the agreement?", a: "Yes. Ask for the sample purchase agreement and take the time you need. We answer questions from your lawyer by phone or in writing." },
];

export default function DocumentsPage() {
  const path = crumbs({ label: "Documents" });
  return (
    <>
      <PageIntro
        path={path}
        title="Read them before you sign"
        lead={`These are the documents behind ${site.name}. Ask for any of them and we e-mail it the same working day, or show you the original at the sales pavilion.`}
      />

      <div className="wrap pb-16 md:pb-24">
        {DOCUMENTS.map((g) => (
          <section key={g.group} aria-labelledby={g.group.toLowerCase().replace(/\s+/g, "-")} className="grid gap-x-12 gap-y-6 border-t border-line py-12 md:py-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id={g.group.toLowerCase().replace(/\s+/g, "-")} className="t-h2">
                {g.group}
              </h2>
              <p className="mt-3 max-w-[36ch]">{g.text}</p>
            </div>
            <ul className="lg:col-span-8">
              {g.items.map((d) => (
                <li key={d.name} className="flex items-center justify-between gap-5 border-b border-line py-4 first:pt-0 md:gap-8">
                  <div>
                    <h3 className="font-semibold">{d.name}</h3>
                    <p className="max-w-[60ch] text-lake-soft">{d.text}</p>
                  </div>
                  <LeadButton kind="document" context={d.name} className="btn btn-line btn-sm shrink-0">
                    Ask for it<span className="sr-only">: {d.name}</span>
                  </LeadButton>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section aria-labelledby="questions" className="wrap grid gap-x-12 gap-y-10 border-t border-line py-16 md:py-24 lg:grid-cols-12">
        <h2 id="questions" className="t-h2 lg:col-span-4">
          About the paperwork
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ} open={1} />
        </div>
      </section>

      <VisitBand title="Go through the contract with us" text="Our legal team explains the purchase agreement and the escrow terms clause by clause, before you sign anything." kind="question" button="Ask a question" context="Documents" />

      <JsonLd data={pageGraph({ ...META, name: META.title, crumbs: path, extra: [faqPage(FAQ, "/documents")] })} />
    </>
  );
}
