import { DOCUMENTS } from "@/lib/content/project";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { CtaBlock } from "@/components/page/CtaBlock";
import { LeadButton } from "@/components/forms/LeadProvider";

export const metadata = pageMeta({
  title: "Project documents",
  description: `Permits, the project declaration and contract templates for ${site.name}. Request any document from the sales team.`,
  path: "/documents",
});

export default function DocumentsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Documents" }]}
        title="Documents"
        lead={`Permits, the project declaration and the contract templates for ${site.name} are available on request. Ask the sales team and we will send them by e-mail the same day, or show the originals in the sales pavilion.`}
      />

      <section className="wrap pb-20 md:pb-28">
        <div className="flex flex-col gap-12">
          {DOCUMENTS.map((g) => (
            <div key={g.group} className="grid-12 gap-y-4">
              <h2 className="t-h2 col-span-4 md:col-span-4">{g.group}</h2>
              <ul className="col-span-4 md:col-span-8">
                {g.items.map((d) => (
                  <li key={d} className="flex items-center justify-between gap-4 border-b border-ash-12 py-4 first:border-t">
                    <span className="flex items-center gap-4">
                      <svg width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden className="shrink-0 text-ash-40">
                        <path d="M1 1h12l6 6v16H1z" stroke="currentColor" strokeWidth="1.4" />
                        <path d="M13 1v6h6" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                      <span className="text-[14px] tracking-[-0.02em] xl:text-[16px]">{d}</span>
                    </span>
                    <LeadButton kind="request" context={`Document: ${d}`} className="t-label shrink-0 hover:text-ink">
                      Request
                    </LeadButton>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBlock title="Need a lawyer’s view?" text="Our legal team will walk you through the purchase agreement and escrow terms before you sign." kind="question" context="Documents" button="Ask a lawyer" />
    </>
  );
}
