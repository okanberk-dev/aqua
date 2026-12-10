import { IconMail, IconPhone, IconPin } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export function Contacts({ id = "contacts" }: { id?: string }) {
  return (
    <section id={id} className="wrap section-y !pb-16 md:!pb-24">
      <div className="grid-12 gap-y-12">
        <Reveal className="col-span-4 flex aspect-auto flex-col justify-center rounded-sm bg-ink p-6 text-white md:col-span-6 md:aspect-square md:p-10 xl:p-[17%]">
          <h2 className="t-h2 max-w-[12ch] tracking-[-0.03em]">Call or write – we answer every day</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-1 xl:mt-14 xl:grid-cols-2">
            <a href={site.phone.href} className="group flex flex-col items-start gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-white text-ink">
                <IconPhone size={16} />
              </span>
              <span className="t-ui whitespace-nowrap group-hover:text-apricot">{site.phone.display}</span>
            </a>
            <a href={`mailto:${site.email.toLowerCase()}`} className="group flex flex-col items-start gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-white text-ink">
                <IconMail size={16} />
              </span>
              <span className="t-ui group-hover:text-apricot">{site.email}</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="col-span-4 flex flex-col justify-center md:col-span-5 md:col-start-8">
          <h2 className="t-h2 max-w-[14ch] tracking-[-0.03em]">Or visit one of our offices</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 xl:mt-14">
            {site.offices.map((o) => (
              <li key={o.city} className="flex flex-col items-start gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-surface text-ink">
                  <IconPin size={16} />
                </span>
                <address className="t-ui not-italic leading-[1.5]">
                  {o.city}
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
