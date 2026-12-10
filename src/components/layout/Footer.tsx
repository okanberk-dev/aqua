import Link from "next/link";
import { site } from "@/lib/site";
import { Ring } from "@/components/ui/Doodles";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden rounded-t-frame bg-ink text-white">
      <div className="wrap grid-12 gap-y-10 pb-8 pt-6 md:min-h-[360px] xl:min-h-[440px] xl:pb-8 xl:pt-7">
        <div className="col-span-4 md:col-span-6">
          <p className="text-[13px] xl:text-[14px]">Project documentation</p>
          <Link href="/#contacts" className="link-u t-ui mt-1 inline-block text-white/90 hover:text-apricot">
            Documents
          </Link>
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            <Link href="/apartments" className="t-ui text-white/70 hover:text-white">
              Apartments
            </Link>
            <Link href="/purchase" className="t-ui text-white/70 hover:text-white">
              Mortgage
            </Link>
            <Link href="/favorites" className="t-ui text-white/70 hover:text-white">
              Favourites
            </Link>
            <Link href="/#contacts" className="t-ui text-white/70 hover:text-white">
              Contacts
            </Link>
          </nav>
        </div>
        <p className="col-span-4 max-w-[52ch] text-[12px] leading-[1.4] text-white/60 md:col-span-5 md:col-start-7 xl:text-[13px]">
          {site.disclaimer}
        </p>

        <div className="col-span-4 flex flex-col-reverse gap-6 self-end md:col-span-12 md:grid md:grid-cols-12 md:gap-4">
          <p className="t-ui self-end text-white/70 md:col-span-6">Made with care for people</p>
          <p className="relative w-fit text-[clamp(48px,4.584vw,88px)] font-light leading-none tracking-[-0.06em] md:col-span-6">
            {site.brand} © {site.year}
            <Ring
              className="absolute -inset-x-8 -inset-y-6 h-[calc(100%+48px)] w-[calc(100%+64px)] opacity-90"
              width={2}
              delay={400}
              duration={1800}
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
