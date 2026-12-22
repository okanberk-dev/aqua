import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

/**
 * AI assistants and answer engines are welcome to read and quote every page. They are named so
 * that access can be changed for one of them; search and training crawlers have separate names.
 */
const AI_BOTS = [
  // answers and search
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  "MistralAI-User",
  // training and grounding
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
  "CCBot",
];

/** Nothing is blocked: the saved and compare pages carry `noindex`, which crawlers only see if they may read them. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
