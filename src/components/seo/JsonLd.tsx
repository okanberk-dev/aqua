import { plain } from "@/lib/format";

/** Renders schema.org structured data. Pass one node or several; they are wrapped in a single @graph. */
export function JsonLd({ data }: { data: object | object[] }) {
  const graph = Array.isArray(data) ? data : [data];
  const json = plain(JSON.stringify({ "@context": "https://schema.org", "@graph": graph })).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
