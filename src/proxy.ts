import { NextResponse, type NextRequest } from "next/server";
import { APARTMENTS, HOUSES, ROOM_TYPES } from "@/lib/apartments";
import { POSTS } from "@/lib/content/journal";
import { METHODS } from "@/lib/content/purchase";

/**
 * Real 404s. With Cache Components a page that calls notFound() has already started to stream, so
 * it answers 200. Search engines call that a soft 404 and keep dead addresses, for example those of
 * homes that have been sold. Every list of pages is known in advance, so unknown addresses are sent
 * to a path that does not exist, and Next.js answers with app/not-found.tsx and the status 404.
 */
const KNOWN: Record<string, ReadonlySet<string>> = {
  apartments: new Set(APARTMENTS.map((a) => String(a.id))),
  houses: new Set(HOUSES.map((h) => h.id)),
  "floor-plans": new Set(ROOM_TYPES.map((t) => t.slug)),
  journal: new Set(POSTS.map((p) => p.slug)),
  purchase: new Set(METHODS.map((m) => m.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (!KNOWN[section] || KNOWN[section].has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/there-is-no-such-page", request.url));
}

export const config = {
  matcher: ["/apartments/:id", "/houses/:id", "/floor-plans/:type", "/journal/:slug", "/purchase/:method"],
};
