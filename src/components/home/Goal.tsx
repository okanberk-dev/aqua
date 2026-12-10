import Image from "next/image";
import sun from "@/assets/illustrations/sun.png";
import womanDog from "@/assets/illustrations/woman-dog.png";
import { Underline } from "@/components/ui/Doodles";
import { Reveal } from "@/components/ui/Reveal";
import { APARTMENTS, HOUSES } from "@/lib/apartments";

const STATS = [
  { value: String(HOUSES.length).padStart(2, "0"), label: "Houses from 9 to 14 floors" },
  { value: String(APARTMENTS.length), label: "Apartments on sale now" },
  { value: "12 HA", label: "Of parks and eco-trails nearby" },
  { value: "3 MIN", label: "Walk to school and kindergarten" },
];

export function Goal() {
  return (
    <section className="wrap section-y relative overflow-hidden">
      <Reveal className="relative">
        <Image
          src={sun}
          alt=""
          sizes="120px"
          className="mb-5 w-14 animate-[spin-slow_40s_linear_infinite] md:absolute md:left-[68%] md:top-[2%] md:mb-0 md:w-[7%] md:max-w-[110px]"
        />
        <h2 className="t-display !leading-[1.04]">
          <span className="block">Project goal is</span>
          <span className="block text-right md:pl-[22%] md:text-left">to create modern,</span>
          <span className="block">
            comfortable and{" "}
            <span className="relative inline-block">
              esthetic
              <Underline className="absolute -bottom-[0.12em] -left-[4%] h-[0.22em] w-[108%]" delay={600} />
            </span>
          </span>
          <span className="block md:pl-[44%]">urban space</span>
        </h2>
        <Image
          src={womanDog}
          alt="Line drawing: a woman playing with her dog"
          sizes="(min-width: 768px) 22vw, 50vw"
          className="ml-auto mt-6 w-1/2 max-w-[340px] md:absolute md:bottom-[-4%] md:right-0 md:mt-0 md:w-[20%]"
        />
      </Reveal>

      <dl className="grid-12 mt-16 gap-y-8 md:mt-24 xl:mt-32">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="col-span-2 flex flex-col border-t border-ash-12 pt-4 md:col-span-3">
            <dt className="t-label order-2 mt-3 max-w-[22ch]">{s.label}</dt>
            <dd className="t-h1 order-1">{s.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
