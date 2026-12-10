import Image from "next/image";
import courtyard from "@/assets/photos/construction.jpg";
import doodleDistrict from "@/assets/illustrations/doodle-district.png";
import doodleFinishing from "@/assets/illustrations/doodle-finishing.png";
import { Reveal } from "@/components/ui/Reveal";

const CARDS = [
  {
    title: "The greenest edge of town",
    text: "12 hectares of meadows and pine wood, the lake and a 6 km eco-trail – all within a 15-minute walk.",
    image: doodleDistrict,
  },
  {
    title: "Ready to move in",
    text: "Fine or designer finishing lets you move in the week you get the keys. Prefer your own design? Choose rough finishing.",
    image: doodleFinishing,
  },
];

export function FutureHome() {
  return (
    <section className="wrap section-y">
      <div className="grid-12 mb-8 gap-y-5 md:mb-12 xl:mb-16">
        <Reveal as="h2" className="t-h1 col-span-4 md:col-span-6">
          Everyday comfort, built in
        </Reveal>
        <Reveal as="p" delay={120} className="t-body col-span-4 max-w-[46ch] md:col-span-5 md:col-start-7 md:pt-4 xl:col-span-3 xl:col-start-7">
          Every house has an underground car park, storage rooms and a room for bikes and prams – all reachable by
          lift. Above ground, the courtyards stay green, quiet and safe for children.
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4 xl:gap-3">
        <Reveal className="group relative min-h-[420px] overflow-hidden rounded-card md:col-span-2 md:min-h-[520px] xl:min-h-[640px]">
          <Image
            src={courtyard}
            alt="A car-free courtyard with lawns, playgrounds and walking paths between the houses"
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 50vw, 100vw"
            className="img-zoom object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.35),rgb(0_0_0/0)_35%,rgb(0_0_0/0)_65%,rgb(0_0_0/0.45))]" />
          <h3 className="absolute left-5 top-5 text-[clamp(24px,1.9vw,40px)] font-light uppercase leading-[1.1] tracking-[-0.05em] text-white md:left-6 md:top-6">
            Car-free
            <br />
            courtyards
          </h3>
          <p className="absolute bottom-5 left-5 max-w-[34ch] text-[12px] leading-snug text-white md:bottom-6 md:left-6 xl:text-[13px]">
            Cars park underground with lift access – the space above is for gardens, playgrounds and neighbours.
          </p>
        </Reveal>

        {CARDS.map((c, i) => (
          <Reveal
            key={c.title}
            delay={120 * (i + 1)}
            className="flex min-h-[420px] flex-col rounded-card bg-surface p-5 md:min-h-[520px] md:p-6 xl:min-h-[640px]"
          >
            <h3 className="text-[clamp(24px,1.9vw,40px)] font-light uppercase leading-[1.1] tracking-[-0.05em]">{c.title}</h3>
            <div className="flex flex-1 items-center justify-center py-8">
              <Image
                src={c.image}
                alt=""
                sizes="280px"
                className="w-[72%] max-w-[320px] transition-transform duration-700 hover:rotate-[-4deg] hover:scale-105"
              />
            </div>
            <p className="max-w-[34ch] text-[12px] leading-snug xl:text-[13px]">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
