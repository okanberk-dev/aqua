import { llmsFull } from "@/lib/llms";

export function GET() {
  return new Response(llmsFull(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
