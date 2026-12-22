import Image from "next/image";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { VisitBand } from "@/components/page/VisitBand";
import { BuildRow } from "@/components/progress/BuildRow";
import { JsonLd } from "@/components/seo/JsonLd";
import { IconCheck } from "@/components/ui/Icons";
import { MILESTONES, REPORTS } from "@/lib/content/project";
import { cx } from "@/lib/format";
import { ID, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Building progress and dates for the keys",
  description: `How far the six houses of ${site.name} are built: progress of each house, quarterly reports with photos, and dates. Houses 1 and 2 get their keys in Q4 2026.`,
  path: "/progress",
  card: "progress",
};
export const metadata = pageMeta(META);

const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

export default function ProgressPage() {
  const path = crumbs({ label: "Building progress" });
  const latest = REPORTS[0];
  return (
    <>
      <PageIntro path={path} title="How far we have built" lead={latest.text} updated={latest.date} />

      <section aria-labelledby="houses" className="wrap pb-16 md:pb-24 xl:pb-32">
        <SectionHead id="houses" title="House by house" text="Each drawing is filled up to the share of the work that is done. The outline is what is still to come." />
        <BuildRow />
      </section>

      <section aria-labelledby="dates" className="bg-mist">
        <div className="wrap grid gap-x-12 gap-y-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="dates" className="t-h2">
              From the first spade to the last key
            </h2>
            <p className="t-lead mt-4 max-w-[36ch]">Three steps are done, three are ahead of us.</p>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {MILESTONES.map((m, i) => (
              <li key={m.date} className="grid grid-cols-[28px_1fr] gap-x-4 pb-8 last:pb-0 sm:grid-cols-[28px_120px_1fr]">
                <span className="relative row-span-2 flex justify-center sm:row-span-1" aria-hidden>
                  {i < MILESTONES.length - 1 && <span className={cx("absolute bottom-[-32px] top-7 w-[1.5px]", m.done ? "bg-lake" : "bg-field")} />}
                  <span className={cx("relative flex h-7 w-7 items-center justify-center", m.done ? "bg-lake text-white" : "border-[1.5px] border-field bg-white")}>{m.done && <IconCheck size={18} />}</span>
                </span>
                <span className="t-fig text-[20px] max-sm:col-start-2">{m.date}</span>
                <span className="max-sm:col-start-2">
                  <h3 className="font-semibold">
                    {m.title}
                    <span className="font-normal text-lake-soft">{m.done ? ", done" : ", planned"}</span>
                  </h3>
                  <p className="mt-0.5 max-w-[52ch]">{m.text}</p>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="reports" className="wrap section">
        <SectionHead id="reports" title="Quarterly reports" text="Pictures marked as a visualisation show how a place will look, not how it looks today." />
        <div className="flex flex-col gap-16 md:gap-24">
          {REPORTS.map((r, i) => (
            <article key={r.quarter} id={r.quarter.toLowerCase().replace(" ", "-")} className="grid scroll-mt-28 gap-x-12 gap-y-6 border-t border-line pt-8 lg:grid-cols-12">
              <header className="lg:col-span-4">
                <p className="text-lake-soft">
                  {r.quarter}, published in <time dateTime={r.date}>{month.format(new Date(`${r.date}T12:00:00Z`))}</time>
                </p>
                <h3 className="t-h2 mt-2 !text-[clamp(24px,2.2vw,34px)]">{r.title}</h3>
                <p className="mt-4 max-w-[46ch]">{r.text}</p>
              </header>
              <div className={cx("grid gap-x-6 gap-y-8 lg:col-span-8", r.photos.length > 1 && "sm:grid-cols-2")}>
                {r.photos.map((p) => (
                  <figure key={p.alt}>
                    <Image src={p.src} alt={p.alt} placeholder="blur" sizes={r.photos.length > 1 ? "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" : "(min-width: 1024px) 62vw, 100vw"} loading={i ? "lazy" : undefined} className={cx("w-full object-cover", r.photos.length > 1 ? "aspect-[4/3]" : "aspect-[16/9]")} style={{ objectPosition: p.pos ?? "50% 50%" }} />
                    <figcaption className="t-small mt-3 text-lake-soft">{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <VisitBand title="Look at the building site yourself" text="We walk you through the finished houses of stage 1, the courtyard and the show flats. It takes about 40 minutes." context="Building progress" />

      <JsonLd data={pageGraph({ ...META, name: META.title, crumbs: path, modified: latest.date, main: ID.residence })} />
    </>
  );
}
