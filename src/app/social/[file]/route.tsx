import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { APARTMENTS, ONE_OF_EACH, byHouse, getApartment, getHouse, type Apartment } from "@/lib/apartments";
import { HOUSE_W, ROOF, ROW, houseHeight, houseMarkup, litMarkup, rowScene } from "@/lib/facade";
import { PLANS, planFrame, planSvg } from "@/lib/plans";
import { LAKE, buildingScene, lakeScene } from "@/lib/scenes";
import { site } from "@/lib/site";
import { CARDS, SOCIAL_SIZE, type Card } from "@/lib/social";

/** The picture shown when a page is shared: /social/<card>.png, one for each key in lib/social.ts. */
export function generateStaticParams() {
  return Object.keys(CARDS).map((key) => ({ file: `${key}.png` }));
}

// The font files carry no kerning: the renderer uses it to draw a word but not to measure it, which leaves wide gaps between words.
const font = (file: string) => readFile(join(process.cwd(), "src/fonts/static", file));
const [besley, cabin, cabinBold] = await Promise.all([font("besley-500.ttf"), font("cabin-400.ttf"), font("cabin-600.ttf")]);

const INK = "#12363d";
const DUSK = "#f2cec1";
const { width: W, height: H } = SOCIAL_SIZE;
const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const svg = (box: string, w: number, h: number, body: string) => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h}">${body}</svg>`);

/** a scene as wide as the picture; `box` is the part of it that is shown */
function band(scene: string, box: { x: number; y: number; w: number; h: number }) {
  const h = Math.round((box.h / box.w) * W);
  return { h, src: svg(`${box.x} ${box.y} ${box.w} ${box.h}`, W, h, scene) };
}
const STREET = { x: 0, y: ROW.top, w: ROW.width, h: ROW.ground - ROW.top };

/** one house, 560 px tall at most, standing on the bottom edge */
function house(id: string, lit: Apartment[]) {
  const floors = getHouse(id)!.floors;
  const tall = houseHeight(floors) + ROOF;
  const k = Math.min(560 / tall, 2.4);
  const w = Math.round((HOUSE_W + 14) * k);
  const h = Math.round(tall * k);
  return { w, h, src: svg(`0 ${-tall} ${HOUSE_W + 14} ${tall}`, w, h, houseMarkup(id, floors) + lit.map(litMarkup).join("")) };
}

const Mark = () => (
  // eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG, not a page
  <img
    alt=""
    width={39}
    height={48}
    src={svg("0 0 26 32", 39, 48, `<path d="M0 0h26v32H0z" fill="${INK}"/><path d="M5 5h7v9H5zM5 18h7v9H5zM14 18h7v9h-7z" fill="#47666d"/><path d="M14 5h7v9h-7z" fill="#fcc97e"/>`)}
  />
);

function Text({ card, size, width }: { card: Card; size: number; width: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", width }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Besley", fontSize: 32 }}>
        <Mark />
        {site.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontFamily: "Besley", fontSize: size, lineHeight: 1.06, letterSpacing: "-0.022em", marginTop: 40 }}>
        {card.title.split("\n").map((line) => (
          <div key={line} style={{ display: "flex", textWrap: "balance" }}>
            {line}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", fontFamily: "Cabin", fontSize: 34, lineHeight: 1.35, marginTop: 20 }}>{card.text}</div>
    </div>
  );
}

function Picture({ card }: { card: Card }) {
  const { art } = card;
  // the houses by the lake stand on the right, so the text keeps to the left of them
  const width = art.kind === "lake" ? 620 : W - 128;
  // a title that needs two lines is set smaller, so that the text under it stays above the roofs
  const size = card.title.length > 24 ? 56 : 84;
  if (art.kind === "row" || art.kind === "building" || art.kind === "lake") {
    let b;
    if (art.kind === "lake") b = band(lakeScene(), { x: 0, y: LAKE.top, w: LAKE.width, h: (LAKE.width * H) / W });
    else if (art.kind === "building") b = band(buildingScene(), STREET);
    else b = band(rowScene(APARTMENTS.filter((a) => art.rooms === undefined || a.rooms === art.rooms)), STREET);
    return (
      <div style={{ display: "flex", width: W, height: H, background: DUSK, color: INK, padding: "52px 64px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={b.src} width={W} height={b.h} style={{ position: "absolute", left: 0, bottom: 0 }} />
        <Text card={card} size={size} width={width} />
      </div>
    );
  }
  if (art.kind === "plans") {
    const all = ONE_OF_EACH.reduce((n, l) => n + l.w, 0);
    const k = (W - 128 - 3 * 32) / all;
    return (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: W, height: H, background: "#e9f1f0", color: INK, padding: "52px 64px 0" }}>
        <Text card={card} size={size} width={W - 128} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `3px solid ${INK}`, marginBottom: 44 }}>
          {ONE_OF_EACH.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img key={l.key} src={uri(planSvg(PLANS[l.key], { width: Math.round(l.w * k) }))} width={Math.round(l.w * k)} height={Math.round(l.h * k)} />
          ))}
        </div>
      </div>
    );
  }
  if (art.kind === "house") {
    const h = house(art.id, byHouse(art.id));
    return (
      <div style={{ display: "flex", width: W, height: H, background: DUSK, color: INK, padding: "52px 64px" }}>
        <Text card={card} size={120} width={W - h.w - 200} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={h.src} width={h.w} height={h.h} style={{ position: "absolute", right: 72, bottom: 0 }} />
      </div>
    );
  }
  const a = getApartment(art.id)!;
  const spec = PLANS[a.layout.key];
  const f = planFrame(spec);
  const k = Math.min(520 / f.w, 520 / f.h);
  const w = Math.round(f.w * k);
  return (
    <div style={{ display: "flex", width: W, height: H, background: DUSK, color: INK }}>
      <div style={{ display: "flex", padding: "52px 16px 52px 64px", width: 600 }}>
        {/* the kind of home, and its area on a line of its own */}
        <Text card={{ ...card, title: card.title.replace(", ", ",\n") }} size={64} width={520} />
      </div>
      <div style={{ display: "flex", width: 600, height: H, background: "#fff", alignItems: "center", justifyContent: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={uri(planSvg(spec, { width: w }))} width={w} height={Math.round(f.h * k)} />
      </div>
    </div>
  );
}

export async function GET(_req: Request, { params }: RouteContext<"/social/[file]">) {
  const { file } = await params;
  const card = CARDS[file.replace(/\.png$/, "")];
  if (!card) return new Response("Not found", { status: 404 });
  return new ImageResponse(<Picture card={card} />, {
    ...SOCIAL_SIZE,
    fonts: [
      { name: "Besley", data: besley, weight: 500, style: "normal" },
      { name: "Cabin", data: cabin, weight: 400, style: "normal" },
      { name: "Cabin", data: cabinBold, weight: 600, style: "normal" },
    ],
    headers: { "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
