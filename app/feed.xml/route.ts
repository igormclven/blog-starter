import { buildFeedXml } from "@/lib/feed";
import { getPostSummaries } from "@/lib/posts";
import { getSiteUrl } from "@/lib/site";

export function GET() {
  const xml = buildFeedXml({
    posts: getPostSummaries(),
    siteUrl: getSiteUrl(),
  });

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
