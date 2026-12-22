"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLead } from "@/components/forms/LeadProvider";
import { IconClose, IconHeart, IconMenu } from "@/components/ui/Icons";
import { useFavorites } from "@/lib/favorites";
import { cx } from "@/lib/format";
import { moreNav, nav, site } from "@/lib/site";
import { Logo } from "./Logo";

const isCurrent = (href: string, pathname: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/genplan" && pathname.startsWith("/houses/"));

export function Header() {
  const open = useLead();
  const { ids } = useFavorites();
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // a link in the menu that leads to the current page, or the back button, must close it too
  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-[62px] items-center gap-x-2 sm:gap-x-6 lg:h-[76px]">
        <Logo />

        <nav aria-label="Main" className="ml-auto hidden min-[1140px]:block">
          <ul className="flex items-center gap-x-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href, pathname) ? "page" : undefined}
                  className="flex h-11 items-center rounded-full px-3 text-[16px] font-semibold decoration-2 underline-offset-[7px] transition-colors duration-150 hover:bg-mist aria-[current=page]:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 min-[1140px]:ml-0 md:gap-2">
          <Link href="/favorites" className="btn-icon relative" aria-label={ids.length ? `Saved homes (${ids.length})` : "Saved homes"}>
            <IconHeart size={24} />
            {ids.length > 0 && (
              <span aria-hidden className="absolute right-0 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-lamp px-1 text-[15px] font-semibold leading-none">
                {ids.length}
              </span>
            )}
          </Link>
          <button type="button" className="btn btn-line btn-sm hidden sm:inline-flex" onClick={() => open("visit")}>
            Book a visit
          </button>
          <button type="button" className="btn-icon -mr-2.5 min-[1140px]:hidden" aria-label="Menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
            <IconMenu size={26} />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 ml-auto h-dvh w-full overflow-y-auto bg-white p-0 sm:w-[420px]"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-[62px] shrink-0 items-center justify-between border-b border-line px-5 md:px-8">
            <Logo />
            <button type="button" className="btn-icon -mr-2.5" aria-label="Close the menu" onClick={close}>
              <IconClose size={26} />
            </button>
          </div>
          <nav aria-label="Menu" className="flex-1 px-5 py-6 md:px-8">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} aria-current={isCurrent(item.href, pathname) ? "page" : undefined} className={cx("block py-2 font-display text-[28px] font-medium leading-[1.2] tracking-[-0.015em]", "decoration-2 underline-offset-[6px] aria-[current=page]:underline")}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-5 border-t border-line pt-4">
              {moreNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} aria-current={isCurrent(item.href, pathname) ? "page" : undefined} className="flex min-h-11 items-center text-[17px] aria-[current=page]:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-5 pb-8 md:px-8">
            <button
              type="button"
              className="btn btn-solid w-full"
              onClick={() => {
                close();
                open("visit");
              }}
            >
              Book a visit
            </button>
            <p className="mt-5 leading-snug">
              <a href={site.phone.href} className="link inline-flex min-h-11 items-center font-semibold">
                {site.phone.display}
              </a>
              <br />
              {site.hours.label}
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
