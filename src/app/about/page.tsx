import Image from "next/image";
import construction from "@/assets/photos/construction.jpg";
import { LinkList } from "@/components/page/LinkList";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { VisitBand } from "@/components/page/VisitBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRINCIPLES, TIMELINE } from "@/lib/content/project";
import { num } from "@/lib/format";
import { ID, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const dev = site.developer;
const META = {
  title: `About ${dev.name}`,
  description: `${dev.name} has built ${dev.projects} neighbourhoods and handed over ${num(dev.homesDelivered)} homes since ${dev.founded}. What we believe in, how we got here and what we build by Blue Lake.`,
  path: "/about",
  card: "about",
};
export const metadata = pageMeta(META);

export default function AboutPage() {
  const path = crumbs({ label: "About the developer" });
  return (
    <>
      <PageIntro
        path={path}
        title="We have built neighbourhoods since 2009"
        lead={`${dev.name} has handed over ${num(dev.homesDelivered)} homes in ${dev.projects} neighbourhoods. One team designs, builds and looks after each of them. ${site.name} by Blue Lake is the largest so far.`}
      />
      <Image src={construction} alt="A planted courtyard with lawns, young trees and curved paths between the houses" sizes="100vw" preload placeholder="blur" className="h-[clamp(240px,40vw,680px)] w-full object-cover" />

      <section aria-labelledby="principles" className="wrap section grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <h2 id="principles" className="t-h2 lg:col-span-4">
          What we hold on to
        </h2>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <h3 className="t-h3">{p.title}</h3>
              <p className="mt-2 max-w-[44ch]">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="history" className="bg-mist">
        <div className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
          <h2 id="history" className="t-h2 lg:col-span-4">
            How we got here
          </h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {TIMELINE.map((t) => (
              <li key={t.year} className="grid grid-cols-[84px_1fr] items-baseline border-t border-field/50 py-5 first:border-0 first:pt-0 md:grid-cols-[132px_1fr]">
                <span className="t-fig text-[24px] md:text-[30px]">{t.year}</span>
                <span className="max-w-[52ch]">{t.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="More about the project" className="wrap py-16 md:py-24">
        <LinkList
          links={[
            { href: "/progress", title: "Building progress", text: "Reports every quarter, with photos and dates." },
            { href: "/documents", title: "Documents", text: "Permits, the project declaration and sample contracts." },
            { href: "/genplan", title: "Site plan", text: "Six houses in three stages around one courtyard." },
          ]}
        />
      </section>

      <VisitBand title="Ask the people who build it" text="Our engineers and the sales team answer questions about the construction, the finish and the dates." kind="question" button="Ask a question" context="About the developer" />

      <JsonLd data={pageGraph({ ...META, type: "AboutPage", name: META.title, crumbs: path, main: ID.org })} />
    </>
  );
}
