import Image from "next/image";
import construction from "@/assets/photos/construction.jpg";
import { PRINCIPLES, TIMELINE } from "@/lib/content/project";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { CtaBlock } from "@/components/page/CtaBlock";
import { LinkGrid } from "@/components/page/LinkGrid";
import { About } from "@/components/home/About";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: `About ${site.developer.name}`,
  description: `${site.developer.name} has built ${site.developer.projects} neighbourhoods and delivered ${site.developer.homesDelivered.toLocaleString("en-GB")} homes since ${site.developer.founded}. Our principles, history and what we are building by Blue Lake.`,
  path: "/about",
  image: construction,
  imageAlt: "A completed car-free courtyard",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "About" }]}
        title={`About ${site.developer.name}`}
        lead={`${site.developer.name} is a developer founded in ${site.developer.founded}. We have delivered ${site.developer.homesDelivered.toLocaleString("en-GB")} homes in ${site.developer.projects} neighbourhoods and design, build and manage each of them with one team. ${site.name} by Blue Lake is our largest project so far.`}
      />

      <About />

      <section className="wrap section-y !pt-0" aria-labelledby="principles">
        <SectionHead id="principles" title="What we believe in" />
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 90} className="flex min-h-[260px] flex-col justify-between rounded-sm bg-surface-2 p-5 xl:min-h-[320px] xl:p-6">
              <span className="t-label">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <h3 className="text-[clamp(22px,1.8vw,34px)] uppercase leading-[1.05] tracking-[-0.04em]">{p.title}</h3>
                <p className="t-body mt-4">{p.text}</p>
              </span>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="history">
        <SectionHead id="history" title="Our story" />
        <div className="grid-12 gap-y-8">
          <ol className="col-span-4 md:col-span-6">
            {TIMELINE.map((t) => (
              <li key={t.year} className="grid grid-cols-[88px_1fr] gap-4 border-b border-ash-12 py-5 xl:grid-cols-[120px_1fr]">
                <span className="t-h3">{t.year}</span>
                <span className="t-body !text-[13px] xl:!text-[15px]">{t.text}</span>
              </li>
            ))}
          </ol>
          <div className="relative col-span-4 min-h-[320px] overflow-hidden rounded-card md:col-span-6">
            <Image src={construction} alt="A finished courtyard with lawns and playgrounds" fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-label="More about the project">
        <LinkGrid
          links={[
            { href: "/progress", title: "Construction progress", text: "Quarterly photo reports and milestones." },
            { href: "/documents", title: "Documents", text: "Permits, project declaration and contract templates." },
            { href: "/genplan", title: "General plan", text: "Six houses in three stages around one courtyard." },
          ]}
        />
      </section>

      <CtaBlock title="Talk to the people who build it" text="Our engineers and sales team answer questions about construction, finishing and timelines." context="About" button="Ask a question" kind="question" />

    </>
  );
}
