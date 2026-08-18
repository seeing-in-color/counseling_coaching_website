import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const baseUrl = site.url.replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Welcome everyone, including AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
      // Google-Extended, etc.) — this is a public-facing marketing site and we
      // WANT to appear in AI search answers.
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
