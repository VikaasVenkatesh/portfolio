import type { MetadataRoute } from "next";

// Crawling stays allowed so LinkedIn and Slack can fetch link previews.
// Pages are kept out of search results by the noindex tag and header instead.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
