import Link from "next/link";
import type { ReactNode } from "react";
import { Row } from "@/components/facade/Row";
import { APARTMENTS } from "@/lib/apartments";

/** Shown while a personal list is empty: what to do, and every home to choose from. */
export function EmptyHomes({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="on-dusk overflow-hidden bg-dusk">
      <div className="wrap pb-8 pt-12 md:pb-12 md:pt-16">
        <h2 className="t-h2 max-w-[20ch]">{title}</h2>
        <p className="t-lead mt-4 max-w-[48ch]">{children}</p>
        <Link href="/apartments" className="btn btn-solid mt-8">
          See all {APARTMENTS.length} homes
        </Link>
      </div>
      <Row lit={APARTMENTS} />
    </section>
  );
}
