import Image from "next/image";
import hero from "@/assets/photos/hero.jpg";
import { minPrice } from "@/lib/apartments";
import { money } from "@/lib/format";
import { site } from "@/lib/site";
import { IconQuestion } from "@/components/ui/Icons";

export function Hero() {
  return (
    <section className="wrap" aria-label="AQUA Residence">
      <div className="relative h-[min(80svh,760px)] overflow-hidden rounded-card md:h-[calc(100svh-104px)] md:max-h-[1080px] md:min-h-[600px] md:rounded-frame">
        <Image
          src={hero}
          alt="AQUA Residence at dusk: residential houses along a landscaped street with people walking"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="100vw"
          quality={85}
          className="animate-[hero-in_2.4s_var(--ease-soft)_both] object-cover object-[38%_60%] md:object-[50%_62%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.08)_0%,rgb(0_0_0/0)_40%,rgb(0_0_0/0.45)_100%)]" />

        {/* sales card */}
        <div
          className="anim-rise absolute left-2 right-2 top-2 flex items-stretch gap-1 rounded-sm bg-white p-1.5 text-ink md:left-auto md:right-4 md:top-4 md:w-[440px] xl:right-6 xl:top-6"
          style={{ ["--d" as string]: "500ms" }}
        >
          <p className="flex items-center rounded-[4px] bg-white px-2.5 text-[15px] uppercase leading-[1.05] tracking-[-0.03em] xl:text-[17px]">
            Now
            <br />
            selling
          </p>
          <dl className="grid flex-1 grid-cols-2 gap-2 rounded-[4px] bg-surface-2 px-3 py-2.5">
            <div>
              <dt className="text-[10px] uppercase text-ash-50">Price</dt>
              <dd className="mt-1 text-[12px] xl:text-[13px]">from {money(minPrice)}</dd>
            </div>
            <div className="relative">
              <dt className="text-[10px] uppercase text-ash-50">Keys</dt>
              <dd className="mt-1 text-[12px] xl:text-[13px]">from Q4 2026</dd>
              <span
                className="absolute right-0 top-0 text-ash-40"
                title="Stage 1 (Houses 1–2) in Q4 2026, stage 2 in Q2 2027, stage 3 in Q4 2027."
              >
                <IconQuestion size={16} />
              </span>
            </div>
          </dl>
        </div>

        <div className="absolute inset-x-0 bottom-0 grid-12 items-end gap-y-5 px-4 pb-5 text-white md:px-6 md:pb-7 xl:px-8 xl:pb-8">
          <h1 className="t-display anim-rise col-span-4 md:col-span-6" style={{ ["--d" as string]: "200ms" }}>
            {site.brand}
            <span className="sr-only">
              {" "}
              Residence – new apartments by {site.location.district} in {site.location.city}
            </span>
          </h1>
          <p className="t-statement anim-rise col-span-4 max-w-[26ch] md:col-span-6" style={{ ["--d" as string]: "400ms" }}>
            — Lakeside homes with city comfort, nine minutes from the water
          </p>
        </div>
      </div>
    </section>
  );
}
