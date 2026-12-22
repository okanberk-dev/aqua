import { LAYOUTS } from "@/lib/apartments";
import { PLANS, planFrame, planSvg } from "@/lib/plans";

/** The floor plans as SVG files: /plans/studio-a.svg and so on, built once from lib/plans.ts. */
export function generateStaticParams() {
  for (const l of LAYOUTS) {
    const f = planFrame(PLANS[l.key]);
    if (f.w !== l.w || f.h !== l.h) throw new Error(`Plan ${l.key} is ${f.w} × ${f.h} cm, but lib/apartments.ts says ${l.w} × ${l.h}. Update LAYOUTS.`);
  }
  return LAYOUTS.map((l) => ({ file: `${l.key}.svg` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/plans/[file]">) {
  const { file } = await params;
  const spec = PLANS[file.replace(/\.svg$/, "")];
  if (!spec) return new Response("Not found", { status: 404 });
  return new Response(planSvg(spec), {
    headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
