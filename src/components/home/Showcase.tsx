import Image, { type StaticImageData } from "next/image";
import { Reveal } from "@/components/ui/Reveal";

/** Full-width render with its headline (the headline is part of the original artwork). */
export function Showcase({
  id,
  image,
  title,
  alt,
  items,
}: {
  id?: string;
  image: StaticImageData;
  title: string;
  alt: string;
  items: { title: string; text: string }[];
}) {
  return (
    <section id={id} className="wrap section-y" aria-labelledby={id ? `${id}-title` : undefined}>
      <h2 id={id ? `${id}-title` : undefined} className="sr-only">
        {title}
      </h2>
      <Reveal className="relative overflow-hidden rounded-card md:rounded-frame">
        <Image
          src={image}
          alt={alt}
          placeholder="blur"
          sizes="100vw"
          quality={85}
          className="h-auto w-full scale-[1.006]"
        />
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
