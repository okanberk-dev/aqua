import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="on-dark no-print mt-auto bg-lake-deep text-white">
      <div className="wrap grid gap-x-12 gap-y-14 pb-10 pt-16 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Logo dark />
          <address className="mt-8 not-italic leading-relaxed">
            <a href={site.phone.href} className="t-fig inline-flex min-h-11 items-center text-[24px] hover:underline">
              {site.phone.display}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">
              {site.email}
            </a>
            <span className="mt-3 block text-foam">
              {site.location.streetAddress}, {site.location.district}
              <br />
              {site.location.city} {site.location.postalCode}
              <br />
              {site.hours.label}
            </span>
          </address>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:col-span-8">
          {footerNav.map((g) => (
            <div key={g.title}>
              <h2 className="font-semibold">{g.title}</h2>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-10 items-center text-[16px] leading-tight text-foam underline-offset-4 hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="t-small flex flex-col gap-x-12 gap-y-4 border-t border-white/20 pt-8 text-foam lg:col-span-12 lg:flex-row lg:justify-between">
          <p className="max-w-[80ch]">
            © {site.year} {site.developer.name}. {site.disclaimer} The project, prices and contacts shown here are illustrative.
          </p>
          <p className="flex shrink-0 gap-6">
            <a href="/feed.xml" className="hover:text-white hover:underline">
              RSS
            </a>
            <a href="/llms.txt" className="hover:text-white hover:underline">
              For AI assistants
            </a>
            <a href="/sitemap.xml" className="hover:text-white hover:underline">
              Sitemap
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
