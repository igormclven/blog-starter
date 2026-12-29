import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";

const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---/;

export interface RouteManifest {
  publishedPosts: string[];
}

export function todayDateKeyUtc(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function generateRouteManifest({
  root = process.cwd(),
  now = new Date(),
}: {
  root?: string;
  now?: Date;
} = {}): RouteManifest {
  const postsDirectory = path.join(root, "content", "posts");
  const today = todayDateKeyUtc(now);

  const files = fs.existsSync(postsDirectory)
    ? fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".mdx"))
    : [];

  const publishedPosts = files
    .filter((file) => {
      const source = fs.readFileSync(path.join(postsDirectory, file), "utf8");
      const match = FRONTMATTER_PATTERN.exec(source);
      if (!match?.[1]) return false;
      const data: unknown = parse(match[1]);
      if (!data || typeof data !== "object") return false;
      const frontmatter = data as { draft?: unknown; date?: unknown };
      if (frontmatter.draft === true) return false;
      if (typeof frontmatter.date !== "string") return false;
      return frontmatter.date <= today;
    })
    .map((file) => file.replace(/\.mdx$/, ""))
    .sort();

  const manifest: RouteManifest = { publishedPosts };
  const outputPath = path.join(root, "lib", "route-manifest.json");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(manifest, null, 2)}\n`);

  return manifest;
}

const entry = process.argv[1];
if (entry && import.meta.url === pathToFileURL(entry).href) {
  generateRouteManifest();
}
