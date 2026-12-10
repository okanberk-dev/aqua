import Link from "next/link";
import { Ring } from "@/components/ui/Doodles";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-8 py-24">
      <p className="t-label">Error 404</p>
      <h1 className="t-display relative">
        Page not{" "}
        <span className="relative inline-block">
          found
          <Ring className="absolute -inset-x-[20%] -inset-y-[35%] h-[170%] w-[140%]" width={2} />
        </span>
      </h1>
      <p className="t-body max-w-[40ch]">The page may have been moved, or the apartment has already been sold.</p>
      <div className="flex flex-wrap gap-2">
        <Link href="/" className="btn btn-solid">
          Main page
        </Link>
        <Link href="/apartments" className="btn btn-line">
          Choose an apartment
        </Link>
      </div>
    </section>
  );
}
