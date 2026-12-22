import { plain } from "@/lib/format";
import { llmsIndex } from "@/lib/llms";

export function GET() {
  return new Response(plain(llmsIndex()), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
