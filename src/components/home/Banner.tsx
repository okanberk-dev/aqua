import Image from "next/image";
import handPlant from "@/assets/illustrations/hand-plant.png";
import { Ring } from "@/components/ui/Doodles";
import { Reveal } from "@/components/ui/Reveal";

export function Banner() {
  return (
    <section className="wrap" aria-label="Home is nine minutes from the lake">
      <div className="relative grid min-h-[380px] grid-cols-4 overflow-hidden rounded-card bg-black px-5 text-white md:min-h-[420px] md:grid-cols-12 md:gap-4 md:rounded-frame md:px-8 xl:min-h-[480px]">
        <Reveal className="col-span-4 self-center pb-48 pt-14 md:col-span-5 md:col-start-8 md:py-0 xl:col-span-4 xl:col-start-9">
          <p className="t-statement !text-[clamp(28px,2.5vw,48px)]">
            — Home is
            <br />
            nine minutes
            <br />
            from the{" "}
            <span className="relative inline-block">
              lake
              <Ring className="absolute -left-[22%] -top-[38%] h-[185%] w-[160%]" width={2} delay={700} />
            </span>
          </p>
        </Reveal>
        <Image
          src={handPlant}
          alt="Line drawing: a hand holding a potted sprout"
          sizes="160px"
          className="absolute bottom-0 left-1/2 w-[92px] -translate-x-1/2 md:left-[50%] md:w-[110px] xl:w-[140px]"
        />
      </div>
    </section>
  );
}
