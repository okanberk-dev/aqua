import Image from "next/image";
import Link from "next/link";
import { HOUSES, HOUSE_PROGRESS } from "@/lib/apartments";
import { MILESTONES, REPORTS } from "@/lib/content/project";
import { cx } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";
import { SectionHead } from "@/components/page/SectionHead";
import { CtaBlock } from "@/components/page/CtaBlock";
import { Progress } from "@/components/home/Progress";
import { Reveal } from "@/components/ui/Reveal";

const fmt = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

export const metadata = pageMeta({
  title: "Construction progress: photo reports",
  description: `How the construction of ${site.name} is going: progress of each house, quarterly photo reports and milestones. Stage 1 keys in Q4 2026.`,
  path: "/progress",
  image: REPORTS[0].photos[0].src,
  imageAlt: REPORTS[0].photos[0].alt,
});

export default function ProgressPage() {
  const latest = REPORTS[0];
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "Main" }, { label: "Construction progress" }]}
        title="Construction progress"
        updated={latest.date}
        lead={`Latest report, ${latest.quarter}: ${latest.text}`}
      />

      <Progress heading={false} />

      <section className="wrap pb-20 md:pb-28" aria-labelledby="houses-progress">
        <SectionHead id="houses-progress" title="By house" text="Share of building work done, updated with each quarterly report." />
        <ul className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 xl:grid-cols-3">
          {HOUSES.map((h) => (
            <li key={h.id} className="border-b border-ash-12 py-5">
              <Link href={`/houses/${h.id}`} className="group block">
                <span className="flex items-baseline justify-between">
                  <span className="t-ui group-hover:opacity-60">House {h.id}</span>
                  <span className="t-label">keys {h.keys}</span>
                </span>
                <span className="mt-4 flex items-center gap-4">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ash-12">
                    <span className="block h-full rounded-full bg-teal" style={{ width: `${HOUSE_PROGRESS[h.id]}%` }} />
                  </span>
                  <span className="w-12 text-right text-[15px] tracking-[-0.02em]">{HOUSE_PROGRESS[h.id]}%</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="milestones">
        <SectionHead id="milestones" title="Milestones" />
        <ol className="relative grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
          {MILESTONES.map((m, i) => (
            <Reveal as="li" key={m.date} delay={i * 70} className={cx("flex min-h-[180px] flex-col justify-between rounded-sm p-5 xl:p-6", m.done ? "bg-ink text-white" : "bg-surface-2")}>
              <span className="flex items-center justify-between">
                <span className="t-ui">{m.date}</span>
                <span className={cx("text-[11px] uppercase", m.done ? "text-apricot" : "text-ash-40")}>{m.done ? "Done" : "Planned"}</span>
              </span>
              <span>
                <span className="block text-[clamp(20px,1.6vw,30px)] uppercase leading-[1.05] tracking-[-0.04em]">{m.title}</span>
                <span className={cx("mt-3 block text-[12px] leading-snug xl:text-[13px]", m.done ? "text-white/70" : "text-ash-70")}>{m.text}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap pb-20 md:pb-28" aria-labelledby="reports">
        <SectionHead id="reports" title="Reports" />
        <div className="flex flex-col gap-14">
          {REPORTS.map((r) => (
            <article key={r.quarter} className="grid-12 gap-y-6 border-t border-ash-12 pt-6">
              <header className="col-span-4 md:col-span-4">
                <p className="t-label">
                  <time dateTime={r.date}>{fmt.format(new Date(`${r.date}T12:00:00Z`))}</time>
                </p>
                <h3 className="t-h3 mt-3">
                  {r.quarter}: {r.title}
                </h3>
                <p className="t-body mt-4 max-w-[46ch]">{r.text}</p>
              </header>
              <ul className="col-span-4 grid grid-cols-2 gap-2 md:col-span-8 xl:grid-cols-3">
                {r.photos.map((p) => (
                  <li key={p.alt} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface">
                    <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1280px) 22vw, 45vw" className="object-cover" style={{ objectPosition: p.pos ?? "50% 50%" }} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBlock title="Get the next report by e-mail" text="Leave your contacts and we will send the quarterly photo report as soon as it is published." kind="register" context="Construction progress" button="Subscribe" />
    </>
  );
}
