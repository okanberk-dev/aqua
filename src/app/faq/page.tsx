import { FaqList } from "@/components/page/FaqList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { ALL_FAQ, FAQ_GROUPS } from "@/lib/content/faq";
import { faqNodes, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Questions about buying and living here",
  description: `Short answers about ${site.name} in ${site.location.city}: prices, sizes, keys, mortgages, instalments, escrow, parking and schools. The ${ALL_FAQ.length} questions buyers ask most.`,
  path: "/faq",
  card: "faq",
};
export const metadata = pageMeta(META);

export default function FaqPage() {
  const path = crumbs({ label: "Questions and answers" });
  return (
    <>
      <PageIntro path={path} title="Questions and answers" lead={`The ${ALL_FAQ.length} questions buyers ask us most about ${site.name}, each answered in a sentence or two. If yours is missing, ask us at the bottom of the page.`} updated />

      <div className="wrap grid gap-x-12 gap-y-10 pb-16 md:pb-24 lg:grid-cols-12">
        <nav aria-label="Topics" className="lg:col-span-4">
          <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:items-start lg:gap-0">
            {FAQ_GROUPS.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="link t-h3 flex min-h-11 items-center pr-4">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-14 lg:col-span-8 md:gap-20">
          {FAQ_GROUPS.map((g, i) => (
            <section key={g.id} aria-labelledby={g.id}>
              <h2 id={g.id} className="t-h2 mb-6 scroll-mt-28">
                {g.title}
              </h2>
              <FaqList items={g.items} open={i ? 0 : 1} />
            </section>
          ))}
        </div>
      </div>

      <VisitBand title="Is yours not here?" text="Write it down and we answer within one working day, or call us between 10:00 and 20:00." kind="question" button="Ask a question" context="Questions and answers" />

      <JsonLd data={pageGraph({ ...META, type: "FAQPage", name: META.title, crumbs: path, props: { mainEntity: faqNodes(ALL_FAQ) } })} />
    </>
  );
}
