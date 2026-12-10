import Image, { type StaticImageData } from "next/image";
import { Reveal } from "@/components/ui/Reveal";

/** Wide panorama with an HTML headline on top and four short points below. */
export function Showcase({
  id,
  image,
  title,
  alt,
  items,
  position = "50% 50%",
}: {
  id?: string;
  image: StaticImageData;
  title: string;
  alt: string;
  items: { title: string; text: string }[];
  position?: string;
}) {
  const titleId = id ? `${id}-title` : undefined;
  return (
    <section id={id} className="wrap section-y" aria-labelledby={titleId}>
      <Reveal className="relative h-[440px] overflow-hidden rounded-card md:h-auto md:min-h-[460px] md:rounded-frame">
        <div className="md:aspect-[var(--r)]" style={{ ["--r" as string]: `${image.width} / ${image.height}` }}>
          <Image
            src={image}
            alt={alt}
            fill
            placeholder="blur"
            sizes="100vw"
            quality={85}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.42)_0%,rgb(0_0_0/0.1)_45%,rgb(0_0_0/0)_70%)]" />
        <h2 id={titleId} className="t-h1 absolute left-5 right-5 top-5 max-w-[18ch] text-white md:left-8 md:top-8 xl:left-10 xl:top-10">
          {title}
        </h2>
      </Reveal>
      <ul className="grid-12 mt-10 gap-y-8 md:mt-14">
        {items.map((it, i) => (
          <Reveal as="li" key={it.title} delay={i * 100} className="col-span-4 border-t border-ash-12 pt-4 md:col-span-4 xl:col-span-3">
            <span className="t-label">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="t-ui mt-4">{it.title}</h3>
            <p className="t-body mt-3 max-w-[38ch]">{it.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
