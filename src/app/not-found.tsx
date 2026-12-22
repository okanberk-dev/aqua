import type { Metadata } from "next";
import Link from "next/link";
import { Scene } from "@/components/facade/Scene";
import { APARTMENTS } from "@/lib/apartments";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is nothing at this address. The home may have been sold, or the page may have moved.",
  // Next adds the noindex tag and the 404 status itself
};

export default function NotFound() {
  return (
    <section className="on-dusk overflow-hidden bg-dusk">
      <div className="wrap pb-10 pt-16 md:pb-16 md:pt-24">
        <h1 className="t-h1 max-w-[18ch]">No lights on at this address</h1>
        <p className="t-lead mt-5 max-w-[48ch]">The home you are looking for may have been sold, or the page has moved. {APARTMENTS.length} other homes are still for sale.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/apartments" className="btn btn-solid">
            See all {APARTMENTS.length} homes
          </Link>
          <Link href="/" className="btn btn-line">
            Go to the home page
          </Link>
          <Link href="/contacts" className="btn btn-line">
            Contacts
          </Link>
        </div>
      </div>
      <Scene name="row" className="block w-full min-w-[980px]" />
    </section>
  );
}
