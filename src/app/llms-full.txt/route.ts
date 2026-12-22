import { plain } from "@/lib/format";
import { llmsFull } from "@/lib/llms";

export function GET() {
  return new Response(plain(llmsFull()), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
