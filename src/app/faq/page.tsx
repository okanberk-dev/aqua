import Link from "next/link";
import { ALL_FAQ, FAQ_GROUPS } from "@/lib/content/faq";
import { pageMeta } from "@/lib/seo";
import { faqPage } from "@/lib/schema";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { FaqList } from "@/components/page/FaqList";
import { QuestionsBlock } from "@/components/forms/QuestionsBlock";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = pageMeta({
  title: "Questions & answers",
  description: `Answers about ${site.name}: prices, completion dates, mortgage, installment plan, parking, schools and pets.`,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Questions & answers" }]}
        title="Questions & answers"
        lead={`Short answers to the questions buyers ask us most often about ${site.name} – from prices and keys to schools, parking and pets. Can't find yours? Ask the sales team at the bottom of the page.`}
      />

      <div className="wrap grid-12 gap-y-10 pb-20 md:pb-28">
        <nav aria-label="Topics" className="col-span-4 md:col-span-3">
          <ul className="flex flex-wrap gap-1 md:sticky md:top-28 md:flex-col md:items-start md:gap-0">
            {FAQ_GROUPS.map((g) => (
              <li key={g.id}>
                <Link href={`#${g.id}`} className="chip md:!rounded-none md:!bg-transparent md:!px-0 md:py-2 md:hover:opacity-60">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-4 flex flex-col gap-14 md:col-span-9">
          {FAQ_GROUPS.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-28" aria-labelledby={`${g.id}-title`}>
              <h2 id={`${g.id}-title`} className="t-h2 mb-6">
                {g.title}
              </h2>
              <FaqList items={g.items} />
            </section>
          ))}
        </div>
      </div>

      <QuestionsBlock context="FAQ" />

      <JsonLd data={faqPage(ALL_FAQ, "/faq")} />
    </>
  );
}
