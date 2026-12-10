import Link from "next/link";
import { footerNav, fullAddress, site } from "@/lib/site";
import { Ring } from "@/components/ui/Doodles";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden rounded-t-frame bg-ink text-white">
      <div className="wrap grid-12 gap-y-12 pb-8 pt-10 md:pt-12 xl:pb-8 xl:pt-14">
        <nav aria-label="Footer" className="col-span-4 grid grid-cols-2 gap-x-4 gap-y-10 md:col-span-12 md:grid-cols-4 xl:col-span-8">
          {footerNav.map((g) => (
            <div key={g.title}>
              <p className="t-label !text-white/40">{g.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13px] text-white/75 transition-colors hover:text-apricot xl:text-[14px]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="col-span-4 flex flex-col gap-4 md:col-span-6 xl:col-span-4">
          <p className="t-label !text-white/40">Sales office</p>
          <a href={site.phone.href} className="t-h3 w-fit hover:text-apricot">
            {site.phone.display}
          </a>
          <a href={`mailto:${site.email.toLowerCase()}`} className="t-ui w-fit text-white/80 hover:text-apricot">
            {site.email}
          </a>
          <address className="text-[13px] not-italic leading-snug text-white/60">
            {fullAddress}
            <br />
            {site.hours.label}
          </address>
        </div>

        <p className="col-span-4 max-w-[60ch] text-[12px] leading-[1.4] text-white/45 md:col-span-6 xl:col-span-8 xl:text-[13px]">
          {site.disclaimer} Project details, prices and contacts on this site are illustrative.
        </p>

        <div className="col-span-4 flex flex-col-reverse gap-6 self-end md:col-span-12 md:grid md:grid-cols-12 md:gap-4">
          <p className="t-ui flex flex-wrap gap-x-6 gap-y-2 self-end text-white/60 md:col-span-6">
            <span>Made with care for people</span>
            <a href="/llms.txt" className="hover:text-white">
              llms.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
          </p>
          <p className="relative w-fit text-[clamp(48px,4.584vw,88px)] font-light leading-none tracking-[-0.06em] md:col-span-6">
            {site.brand} © {site.year}
            <Ring className="absolute -inset-x-8 -inset-y-6 h-[calc(100%+48px)] w-[calc(100%+64px)] opacity-90" width={2} delay={400} duration={1800} />
          </p>
        </div>
      </div>
    </footer>
  );
}
