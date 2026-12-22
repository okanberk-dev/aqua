import { SCENES, type SceneName } from "@/lib/scenes";

/** The drawings as SVG files: /scenes/lake.svg and so on, built once from lib/scenes.ts. */
export function generateStaticParams() {
  return Object.keys(SCENES).map((name) => ({ file: `${name}.svg` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/scenes/[file]">) {
  const { file } = await params;
  const name = file.replace(/\.svg$/, "");
  if (!Object.hasOwn(SCENES, name)) return new Response("Not found", { status: 404 });
  const s = SCENES[name as SceneName];
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.x} ${s.y} ${s.w} ${s.h}" width="${s.w}" height="${s.h}">${s.draw()}</svg>`, {
    headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
