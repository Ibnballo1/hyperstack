import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

export const postCategories = [
  "Software development",
  "Artificial intelligence",
  "Business automation",
  "Digital transformation",
  "Technology trends",
  "Business growth",
  "Web and mobile apps",
] as const;

export type PostCategory = (typeof postCategories)[number];

export type PostMeta = {
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  category: PostCategory;
  draft?: boolean;
};

export type Post = PostMeta & {
  slug: string;
  readingMinutes: number;
  Content: ComponentType;
};

export type PostSummary = Omit<Post, "Content">;

const postsDir = path.join(process.cwd(), "content", "posts");

function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!getPostSlugs().includes(slug)) return null;

  const mod = (await import(`@/content/posts/${slug}.mdx`)) as unknown as {
    default: ComponentType;
    metadata?: PostMeta;
  };
  if (!mod.metadata || mod.metadata.draft) return null;

  const raw = fs.readFileSync(path.join(postsDir, `${slug}.mdx`), "utf8");
  const words = raw.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    ...mod.metadata,
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    Content: mod.default,
  };
}

export async function getAllPosts(): Promise<Post[]> {
  const posts = await Promise.all(getPostSlugs().map(getPost));
  return posts
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
