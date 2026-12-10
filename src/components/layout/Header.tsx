"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { IconChevronRight, IconClose, IconHeart, IconList, IconMenu } from "@/components/ui/Icons";
import { useLead } from "@/components/forms/LeadProvider";
import { useFavorites } from "@/lib/favorites";
import { nav, site } from "@/lib/site";
import { cx } from "@/lib/format";
import { Squiggle } from "@/components/ui/Doodles";

export function Header() {
  const open = useLead();
  const { ids } = useFavorites();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 240 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y <= 240) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the menu when the route changes
  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  const openMenu = () => menuRef.current?.showModal();
  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-40 bg-white/95 backdrop-blur-sm transition-[transform,box-shadow] duration-500",
          hidden && "-translate-y-full",
          scrolled && "shadow-[0_1px_0_var(--color-ash-12)]",
        )}
      >
        <div className="wrap grid h-[64px] grid-cols-[1fr_auto_1fr] items-center xl:h-[80px]">
          <div className="flex items-center">
            {/* desktop: MENU + arrow; mobile: square burger */}
            <button
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              className="group hidden h-11 items-stretch overflow-hidden rounded-sm border-[1.5px] border-ink md:flex xl:h-12"
            >
              <span className="t-ui flex items-center px-4 transition-colors group-hover:bg-surface-2">Menu</span>
              <span className="flex w-10 items-center justify-center bg-ink text-white xl:w-11">
                <IconChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              aria-haspopup="dialog"
              className="btn btn-line btn-icon !h-10 !w-10 md:hidden"
            >
              <IconMenu size={18} />
            </button>
          </div>

          <Logo />

          <div className="flex items-center justify-end gap-2">
            <Link href="/apartments" aria-label="Apartment catalogue" className="btn btn-line btn-icon hidden xl:inline-flex">
              <IconList size={18} />
            </Link>
            <Link
              href="/favorites"
              aria-label={`Favourites (${ids.length})`}
              className="btn btn-line btn-icon relative hidden md:inline-flex"
            >
              <IconHeart size={18} />
              {ids.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-apricot px-1 text-[10px] text-ink">
                  {ids.length}
                </span>
              )}
            </Link>
            <button type="button" onClick={() => open("register")} className="btn btn-solid !h-10 !px-3 md:!h-11 md:!px-5 xl:!h-12">
              Register
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
        className="m-0 h-dvh w-full bg-transparent p-0 backdrop:bg-ink/40 md:w-[min(720px,100%)]"
      >
        <div className="flex h-full flex-col bg-white text-ink open:animate-[rise-in_.4s]">
          <div className="wrap flex h-[64px] items-center justify-between xl:h-[80px]">
            <button type="button" onClick={closeMenu} className="group flex h-10 items-stretch overflow-hidden rounded-sm border-[1.5px] border-ink xl:h-12">
              <span className="t-ui flex items-center px-4">Close</span>
              <span className="flex w-10 items-center justify-center bg-ink text-white xl:w-11">
                <IconClose size={14} />
              </span>
            </button>
          </div>
          <nav className="wrap mt-6 flex-1 overflow-y-auto md:mt-10">
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-ash-12">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-3.5 aria-[current=page]:text-teal md:gap-6 md:py-4"
                  >
                    <span className="t-label w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative text-[clamp(22px,2.8vw,38px)] font-light uppercase leading-none tracking-[-0.06em]">
                      {item.label}
                      <Squiggle className="absolute -bottom-2 left-0 h-3 w-full opacity-0 transition-opacity group-hover:opacity-100" instant />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap grid grid-cols-2 gap-4 py-6 md:py-8">
            <div>
              <p className="t-label mb-2">Phone</p>
              <a href={site.phone.href} className="t-ui">
                {site.phone.display}
              </a>
            </div>
            <div>
              <p className="t-label mb-2">E-mail</p>
              <a href={`mailto:${site.email.toLowerCase()}`} className="t-ui">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
