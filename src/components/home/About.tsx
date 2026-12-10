import Link from "next/link";
import { Circle, Wave, Zigzag } from "@/components/ui/Doodles";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { cx } from "@/lib/format";

const CARDS = [
  {
    key: "n1",
    big: String(site.developer.founded),
    text: "Founded as a small family company restoring houses in the old town",
    cls: "bg-surface-2 text-ink",
    pos: "xl:left-[9.8%] xl:top-[12.3%]",
    float: "0s",
  },
  {
    key: "brand",
    big: site.brand,
    text: "We design, build and then look after our neighbourhoods – one team from the first sketch to the last repair",
    cls: "bg-teal text-white",
    pos: "xl:left-[66.7%] xl:top-[1%]",
    float: "-2s",
  },
  {
    key: "top5",
    big: site.developer.homesDelivered.toLocaleString("en-GB"),
    text: "Homes delivered to their owners, on time or early",
    cls: "bg-ink text-white",
    pos: "xl:left-[50.4%] xl:top-[33.8%]",
    float: "-4s",
  },
  {
    key: "n2",
    big: String(site.developer.projects).padStart(2, "0"),
    text: "Neighbourhoods built, every one of them with car-free courtyards since 2019",
    cls: "bg-apricot text-ink",
    pos: "xl:left-[26%] xl:top-[53.8%]",
    float: "-1s",
  },
];

export function About() {
  return (
    <section className="wrap section-y overflow-hidden" aria-labelledby="about-title">
      <div className="relative xl:aspect-[1026/930]">
        <h2
          id="about-title"
          className="t-display relative z-0 !text-[clamp(30px,4.45vw,86px)] !leading-[1.02] xl:absolute xl:inset-x-0 xl:top-[27%]"
        >
          <span className="block xl:text-right">{site.developer.name} –</span>
          <span className="block">a family-founded builder</span>
          <span className="block xl:pl-[17%]">
            of{" "}
            <span className="relative inline-block">
              calm
              <Zigzag className="absolute -bottom-[0.32em] left-0 h-[0.3em] w-full" delay={500} />
            </span>
            , well-made homes
          </span>
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-4 xl:mt-0 xl:block">
          {CARDS.map((c, i) => (
            <Reveal
              key={c.key}
              delay={i * 120}
              className={cx("z-10 xl:absolute xl:w-[23.5%]", c.pos)}
            >
              <div
                className={cx(
                  "flex aspect-square flex-col rounded-sm p-3 md:p-4 xl:animate-[float-y_7s_ease-in-out_infinite] xl:p-5",
                  c.cls,
                )}
                style={{ animationDelay: c.float }}
              >
                <div className="flex flex-1 items-center justify-center">
                  <p className="relative text-[clamp(28px,2.9vw,56px)] font-light leading-none tracking-[-0.04em]">
                    {c.big}
                    {c.key === "brand" && <Wave className="absolute -bottom-3 left-0 h-3 w-[120%]" delay={600} />}
                    {c.key === "n2" && <Circle className="absolute -inset-[30%] h-[160%] w-[160%]" delay={600} />}
                  </p>
                </div>
                <p className="max-w-[30ch] text-[11px] leading-snug xl:text-[12px]">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 xl:absolute xl:left-1/2 xl:top-[85%] xl:mt-0 xl:-translate-x-1/2">
          <Link href="/about" className="btn btn-solid btn-sm w-48">
            About the developer
          </Link>
          <Link href="/progress" className="btn btn-apricot btn-sm w-48">
            Construction progress
          </Link>
        </div>
      </div>
    </section>
  );
}
