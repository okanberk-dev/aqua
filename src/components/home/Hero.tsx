import { getImageProps } from "next/image";
import Link from "next/link";
import tall from "@/assets/photos/hero-tall.jpg";
import wide from "@/assets/photos/hero.jpg";
import { LeadButton } from "@/components/forms/LeadProvider";
import { APARTMENTS, HOUSES, minPrice } from "@/lib/apartments";
import { money } from "@/lib/format";
import { site } from "@/lib/site";

/**
 * Two crops of one picture: phones get the tall one with more sky above the houses.
 * From 768 px the picture stands on its bottom edge and grows with the width, so the roofs are always
 * 27vw above that edge. The text is centred in the sky over them and never lies on a house.
 */
export function Hero() {
  const common = { alt: "The houses at dusk with lights in the windows, trees in front and people walking past", sizes: "100vw", quality: 75, fetchPriority: "high", loading: "eager" } as const;
  const { srcSet: tallSet } = getImageProps({ ...common, src: tall }).props;
  const { srcSet: wideSet, ...img } = getImageProps({ ...common, src: wide }).props;
  return (
    <section className="relative isolate flex min-h-[640px] overflow-hidden max-md:h-[min(calc(100svh-62px),760px)] md:h-[clamp(520px,51.7vw,max(100svh-76px,27vw+320px))] md:min-h-0">
      <picture>
        <source media="(width < 768px)" srcSet={tallSet} sizes="100vw" />
        <source srcSet={wideSet} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- art direction needs <picture>; alt comes from getImageProps */}
        <img {...img} className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_100%]" />
      </picture>
      <div className="w-full px-5 pt-9 md:mb-[27vw] md:ml-[29.5%] md:self-center md:px-0 md:pr-8 md:pt-0">
        <h1 className="t-display md:whitespace-nowrap">Homes by Blue&nbsp;Lake</h1>
        <p data-answer className="t-lead mt-4 max-w-[31em] md:mt-5">
          {APARTMENTS.length} studios and flats in six houses around a car-free courtyard in {site.location.city}. From {money(minPrice)}, with first keys in {HOUSES[0].keys}.
        </p>
        <div className="on-dusk mt-6 flex flex-wrap gap-3">
          <Link href="/apartments" className="btn btn-solid">
            See all {APARTMENTS.length} homes
          </Link>
          <LeadButton kind="visit" className="btn btn-line">
            Book a visit
          </LeadButton>
        </div>
      </div>
    </section>
  );
}
