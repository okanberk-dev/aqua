import { llmsIndex } from "@/lib/llms";

export function GET() {
  return new Response(llmsIndex(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
